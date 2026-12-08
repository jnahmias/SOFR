import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

// This monitor is intentionally advisory. It fingerprints normalized text from the two official
// SIFMA calendar pages and reports differences for human review; it never edits the maintained
// holiday calendar or attempts to infer which dates changed.
export const sources = Object.freeze([
  {
    id: "current",
    title: "SIFMA Holiday Schedule",
    url: "https://www.sifma.org/resources/guides-playbooks/holiday-schedule",
  },
  {
    id: "archive",
    title: "SIFMA U.S. Holiday Archive",
    url: "https://www.sifma.org/resources/guides-playbooks/us-holiday-archive",
  },
]);

// Remove presentation and executable markup so ordinary layout changes are less likely to trigger
// a review issue. This is deliberately not a semantic HTML parser: a large extraction-size guard
// below turns major page-structure failures into a maintenance alert instead of a false change.
export function normalizeSourceHtml(html) {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;|&#160;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;|&#34;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/\s+/g, " ")
    .trim();
}

// SHA-256 provides a compact, reproducible comparison value for normalized source text. It is not
// used as a security trust decision or as evidence that the maintained calendar is correct.
export function fingerprint(text) {
  return createHash("sha256").update(text, "utf8").digest("hex");
}

// The previous successful workflow artifact is the comparison baseline. A missing baseline is an
// expected first-run condition; it records current fingerprints without opening a change issue.
export function compareReports(previous, current) {
  if (!previous) return { status: "baseline", changes: [] };
  const changes = current.sources
    .map((source) => {
      const prior = previous.sources.find((candidate) => candidate.id === source.id);
      if (!prior)
        return {
          id: source.id,
          kind: "missing-baseline",
          previous: null,
          current: source.fingerprint,
        };
      if (prior.fingerprint !== source.fingerprint) {
        return {
          id: source.id,
          kind: "content-change",
          previous: prior.fingerprint,
          current: source.fingerprint,
        };
      }
      return null;
    })
    .filter(Boolean);
  return { status: changes.length ? "changed" : "unchanged", changes };
}

// Retrieve one official page and retain enough HTTP and extraction metadata for troubleshooting.
// A normalized result below 500 characters is treated as extraction failure, not a calendar change.
async function retrieveSource(source) {
  const response = await fetch(source.url, {
    headers: { "user-agent": "SOFR-Dashboard-SIFMA-Monitor/1.0" },
    redirect: "follow",
  });
  if (!response.ok) throw new Error(`${source.title} returned HTTP ${response.status}.`);
  const html = await response.text();
  const normalized = normalizeSourceHtml(html);
  if (normalized.length < 500) {
    throw new Error(`${source.title} extraction produced only ${normalized.length} characters.`);
  }
  return {
    ...source,
    finalUrl: response.url,
    fingerprint: fingerprint(normalized),
    normalizedLength: normalized.length,
    etag: response.headers.get("etag"),
    lastModified: response.headers.get("last-modified"),
    normalizedText: normalized,
  };
}

// Write a machine-readable report plus normalized source excerpts. Exit status 2 means a content
// difference; status 1 means retrieval or extraction failure; status 0 means baseline or unchanged.
async function main() {
  const outputDirectory = process.argv[2] || "dist/sifma-monitor";
  const previousPath = process.argv[3];
  const retrieved = [];
  for (const source of sources) retrieved.push(await retrieveSource(source));
  const report = {
    schemaVersion: 1,
    retrievedAt: new Date().toISOString(),
    sources: retrieved.map(({ normalizedText, ...source }) => source),
  };
  const previous = previousPath ? JSON.parse(await readFile(previousPath, "utf8")) : null;
  report.comparison = compareReports(previous, report);
  await mkdir(outputDirectory, { recursive: true });
  await writeFile(
    path.join(outputDirectory, "report.json"),
    `${JSON.stringify(report, null, 2)}\n`,
  );
  for (const source of retrieved) {
    await writeFile(path.join(outputDirectory, `${source.id}.txt`), `${source.normalizedText}\n`);
  }
  process.stdout.write(`${JSON.stringify(report.comparison)}\n`);
  if (report.comparison.status === "changed") process.exitCode = 2;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((error) => {
    console.error(error.stack || error.message);
    process.exitCode = 1;
  });
}
