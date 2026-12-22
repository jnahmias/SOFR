import assert from "node:assert/strict";
import test from "node:test";

import {
  compareReports,
  fingerprint,
  normalizeSourceHtml,
} from "../scripts/monitor-sifma-sources.mjs";

test("SIFMA monitor removes scripts and presentation-only whitespace", () => {
  const first = normalizeSourceHtml(
    "<main><h1>Holiday Schedule</h1><p>U.S. fixed income</p></main>",
  );
  const second = normalizeSourceHtml(
    "<main>\n<h1> Holiday   Schedule </h1><script>noise()</script><p>U.S. fixed income</p>\n</main>",
  );
  assert.equal(first, second);
  assert.equal(fingerprint(first), fingerprint(second));
});

test("SIFMA monitor distinguishes baseline, unchanged, and changed reports", () => {
  const prior = { sources: [{ id: "current", fingerprint: "a" }] };
  assert.equal(compareReports(null, prior).status, "baseline");
  assert.equal(compareReports(prior, prior).status, "unchanged");
  const comparison = compareReports(prior, { sources: [{ id: "current", fingerprint: "b" }] });
  assert.equal(comparison.status, "changed");
  assert.deepEqual(comparison.changes, [
    { id: "current", kind: "content-change", previous: "a", current: "b" },
  ]);
});

test("unapproved source remains changed after repeated observations", () => {
  const approved = { sources: [{ id: "current", fingerprint: "approved" }] };
  const observed = { sources: [{ id: "current", fingerprint: "new" }] };
  assert.equal(compareReports(approved, observed).status, "changed");
  assert.equal(compareReports(approved, observed).status, "changed");
  assert.equal(compareReports(observed, observed).status, "unchanged");
});

test("missing approved archive fingerprint requires review", () => {
  const approved = { sources: [{ id: "current", fingerprint: "a" }] };
  const observed = {
    sources: [
      { id: "current", fingerprint: "a" },
      { id: "archive", fingerprint: "b" },
    ],
  };
  assert.deepEqual(compareReports(approved, observed).changes, [
    { id: "archive", kind: "missing-baseline", previous: null, current: "b" },
  ]);
});
