import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import vm from "node:vm";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const calendarSource = fs.readFileSync(path.join(root, "sifma-us-holidays.js"), "utf8");
const dashboardSource = fs.readFileSync(path.join(root, "sofr-dashboard.html"), "utf8");

function extractFunction(source, functionName) {
  const start = source.indexOf(`function ${functionName}(`);
  assert.notEqual(start, -1, `function ${functionName} not found`);
  const bodyStart = source.indexOf("{", start);
  let depth = 0;
  let quote = null;
  let escaped = false;
  for (let index = bodyStart; index < source.length; index += 1) {
    const character = source[index];
    if (quote) {
      if (escaped) escaped = false;
      else if (character === "\\") escaped = true;
      else if (character === quote) quote = null;
      continue;
    }
    if (['"', "'", "`"].includes(character)) {
      quote = character;
      continue;
    }
    if (character === "{") depth += 1;
    if (character === "}") {
      depth -= 1;
      if (depth === 0) return source.slice(start, index + 1);
    }
  }
  throw new Error(`Unterminated function ${functionName}`);
}

function loadCalendar() {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(calendarSource, sandbox, {
    filename: "sifma-us-holidays.js",
    timeout: 1_000,
  });
  return sandbox.window.SIFMA_US_HOLIDAYS;
}

const calendar = loadCalendar();
const fullCloseDates = new Set(
  calendar.events
    .filter((event) => event.recommendation === "full-close")
    .map((event) => event.date),
);

function iso(date) {
  return date.toISOString().slice(0, 10);
}

function nextPublicationDay(dateString) {
  const date = new Date(`${dateString}T12:00:00Z`);
  do {
    date.setUTCDate(date.getUTCDate() + 1);
  } while (date.getUTCDay() === 0 || date.getUTCDay() === 6 || fullCloseDates.has(iso(date)));
  return iso(date);
}

test("calendar exposes the expected schema and coverage", () => {
  assert.equal(calendar.schemaVersion, 1);
  assert.equal(calendar.calendarId, "SIFMA-US-FIXED-INCOME");
  assert.equal(calendar.coverage.firstYear, 2015);
  assert.equal(calendar.coverage.lastYear, 2028);
  assert.equal(calendar.coverage.firstDate, "2015-01-01");
  assert.equal(calendar.coverage.lastDate, "2028-12-31");
});

test("calendar data is frozen for runtime integrity", () => {
  assert.equal(Object.isFrozen(calendar), true);
  assert.equal(Object.isFrozen(calendar.events), true);
  assert.equal(calendar.events.every(Object.isFrozen), true);
});

test("events are valid, sorted, and unique by date and recommendation", () => {
  const seen = new Set();
  let previousDate = "";
  for (const event of calendar.events) {
    assert.match(event.date, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(!Number.isNaN(Date.parse(`${event.date}T12:00:00Z`)));
    assert.ok(["full-close", "early-close"].includes(event.recommendation));
    if (event.recommendation === "early-close") {
      assert.match(event.closeTimeEastern, /^\d{2}:\d{2}$/);
    }
    const key = `${event.date}|${event.recommendation}`;
    assert.equal(seen.has(key), false, `duplicate event ${key}`);
    seen.add(key);
    assert.ok(event.date >= previousDate, `${event.date} precedes ${previousDate}`);
    previousDate = event.date;
  }
});

test("calendar includes both full-close and early-close recommendations", () => {
  const counts = calendar.events.reduce((result, event) => {
    result[event.recommendation] = (result[event.recommendation] ?? 0) + 1;
    return result;
  }, {});
  assert.ok(counts["full-close"] > 0);
  assert.ok(counts["early-close"] > 0);
});

test("2026 Good Friday remains early-close-only", () => {
  assert.equal(fullCloseDates.has("2026-04-03"), false);
  assert.ok(
    calendar.events.some(
      (event) =>
        event.date === "2026-04-03" &&
        event.recommendation === "early-close" &&
        event.closeTimeEastern === "12:00",
    ),
  );
});

test("2027 Good Friday is a full close", () => {
  assert.equal(fullCloseDates.has("2027-03-26"), true);
});

test("publication calculation advances an ordinary business day", () => {
  assert.equal(nextPublicationDay("2026-12-03"), "2026-12-04");
});

test("publication calculation skips a weekend", () => {
  assert.equal(nextPublicationDay("2026-12-04"), "2026-12-07");
});

test("publication calculation skips the Christmas full close and weekend", () => {
  assert.equal(nextPublicationDay("2026-12-24"), "2026-12-28");
});

test("early closes do not suppress publication", () => {
  assert.equal(nextPublicationDay("2026-12-23"), "2026-12-24");
});

test("dashboard loads the calendar as a classic sibling script", () => {
  assert.match(dashboardSource, /<script src="\.\/sifma-us-holidays\.js"><\/script>/);
  assert.match(dashboardSource, /validateHolidayCalendar/);
  assert.match(dashboardSource, /nextPublicationDay/);
  assert.match(dashboardSource, /state\.fullCloseDates/);
});

test("New York ISO date uses the prior local day before the EST midnight boundary", () => {
  const functionSource = extractFunction(dashboardSource, "isoDateInNewYork");
  const isoDateInNewYork = vm.runInNewContext(`(${functionSource})`);

  assert.equal(isoDateInNewYork(new Date("2026-12-08T04:30:00Z")), "2026-12-07");
  assert.equal(isoDateInNewYork(new Date("2026-12-08T05:30:00Z")), "2026-12-08");
});

test("New York ISO date uses the prior local day before the EDT midnight boundary", () => {
  const functionSource = extractFunction(dashboardSource, "isoDateInNewYork");
  const isoDateInNewYork = vm.runInNewContext(`(${functionSource})`);

  assert.equal(isoDateInNewYork(new Date("2026-07-08T03:30:00Z")), "2026-07-07");
  assert.equal(isoDateInNewYork(new Date("2026-07-08T04:30:00Z")), "2026-07-08");
});

test("UTC ISO date helper returns the UTC calendar date", () => {
  const functionSource = extractFunction(dashboardSource, "isoDateUtc");
  const isoDateUtc = vm.runInNewContext(`(${functionSource})`);

  assert.equal(isoDateUtc(new Date("2026-12-08T23:59:59Z")), "2026-12-08");
});

test("basis-point helper returns differences only for finite rates", () => {
  const functionSource = extractFunction(dashboardSource, "basisPointDifference");
  const basisPointDifference = vm.runInNewContext(`(${functionSource})`);

  assert.ok(Math.abs(basisPointDifference(3.93, 3.93574) + 0.574) < 1e-12);
  assert.equal(basisPointDifference(null, 3.93574), null);
  assert.equal(basisPointDifference(3.93, Number.NaN), null);
});

test("dashboard source supports commit and blob revision metadata", () => {
  assert.match(dashboardSource, /const GIT_COMMIT_ID = "\$Format:%H\$"/);
  assert.match(dashboardSource, /const DASHBOARD_BLOB_ID = "\$Id(?:: [0-9a-f]{40,64} )?\$"/);
  assert.match(dashboardSource, /function displayedCommitId\(\)/);
  assert.match(dashboardSource, /function displayedBlobId\(\)/);
});

test("blob ID parser handles literal and expanded Git ident values", () => {
  const functionSource = extractFunction(dashboardSource, "displayedBlobId");
  const evaluate = (value) =>
    vm.runInNewContext(
      `(() => { const DASHBOARD_BLOB_ID = ${JSON.stringify(value)}; ${functionSource}; return displayedBlobId(); })()`,
    );

  assert.equal(evaluate("$Id$"), "Unavailable until Git rewrites the file");
  assert.equal(evaluate("$Id: 57656517d25ea55a80bb4b4f2deade598bd87bc5 $"), "57656517d25e");
  assert.equal(evaluate("$Id: not-a-git-object-id $"), "Invalid blob ID");
});

test("blob ID parser contains no second expandable ident marker", () => {
  const functionSource = extractFunction(dashboardSource, "displayedBlobId");

  assert.equal(functionSource.includes("$Id"), false);
  assert.match(functionSource, /const prefix = "\$" \+ "Id: ";/);
});

test("dashboard explains how to inspect a blob ID", () => {
  assert.match(dashboardSource, /git show <blob-id>/);
  assert.match(dashboardSource, /git cat-file -p <blob-id>/);
  assert.match(dashboardSource, /aria-label="About \${label}"/);
});

test("remaining dashboard enhancements are present", () => {
  const updateButton = dashboardSource.indexOf('id="update"');
  const presets = dashboardSource.indexOf('aria-label="Date-range presets"');
  const csvButton = dashboardSource.indexOf('id="downloadCsv"');
  assert.ok(updateButton >= 0 && updateButton < presets && presets < csvButton);
  assert.match(dashboardSource, /id="printDashboard"/);
  assert.match(dashboardSource, /function printDashboard\(\)/);
  assert.match(dashboardSource, /window\.print\(\)/);
  assert.match(dashboardSource, /role="application"/);
  assert.match(dashboardSource, /id="chartLive"/);
  assert.match(dashboardSource, /aria-live="polite"/);
  for (const key of ["ArrowLeft", "ArrowRight", "Home", "End", "Escape"]) {
    assert.match(dashboardSource, new RegExp(`"${key}"`));
  }
});

test("latest rate tiles include prior-reading net changes", () => {
  assert.match(dashboardSource, /id="sofrChange"/);
  assert.match(dashboardSource, /id="avgChange"/);
  assert.match(dashboardSource, /function renderPriorReadingChange\(/);
  assert.match(
    dashboardSource,
    /basisPointDifference\(latestReading\[property\], priorReading\[property\]\)/,
  );
  for (const indicator of ["▲", "▼", "◆"]) {
    assert.match(dashboardSource, new RegExp(indicator));
  }
});

test("y-axis aligns its domain and ticks to one-eighth percentage points", () => {
  const functionSource = extractFunction(dashboardSource, "calculateEighthPointAxis");
  const calculateEighthPointAxis = vm.runInNewContext(`(${functionSource})`);
  const axis = calculateEighthPointAxis([3.68, 3.93]);

  assert.equal(axis.minimum, 3.5);
  assert.equal(axis.maximum, 4.125);
  assert.deepEqual(JSON.parse(JSON.stringify(axis.ticks)), [3.5, 3.625, 3.75, 3.875, 4, 4.125]);
  for (const tick of axis.ticks) {
    assert.equal(Number.isInteger(tick / 0.125), true);
  }
});

test("one-eighth percentage-point labels omit unnecessary trailing zeros", () => {
  const functionSource = extractFunction(dashboardSource, "formatEighthPointPercent");
  const formatEighthPointPercent = vm.runInNewContext(`(${functionSource})`);

  assert.equal(formatEighthPointPercent(3.625), "3.625%");
  assert.equal(formatEighthPointPercent(3.75), "3.75%");
  assert.equal(formatEighthPointPercent(4), "4%");
});

test("request sequencing accepts only the active response", () => {
  const functionSource = extractFunction(dashboardSource, "isCurrentRequest");
  const isCurrentRequest = vm.runInNewContext(`(${functionSource})`);

  assert.equal(isCurrentRequest(2, 2), true);
  assert.equal(isCurrentRequest(1, 2), false);
});

test("dashboard aborts an earlier request without presenting an error", () => {
  assert.match(dashboardSource, /activeRequestController\?\.abort\(\)/);
  assert.match(dashboardSource, /signal: controller\.signal/);
  assert.match(dashboardSource, /category === "cancelled"/);
});

test("request failures are classified for retry behavior", () => {
  const classifySource = extractFunction(dashboardSource, "classifyRequestFailure");
  const classifyRequestFailure = vm.runInNewContext(`(${classifySource})`);
  const http = (status) =>
    Object.assign(new Error(`HTTP ${status}`), { name: "HttpError", status });

  assert.equal(
    classifyRequestFailure(new DOMException("Request timed out", "AbortError")),
    "timeout",
  );
  assert.equal(classifyRequestFailure(new DOMException("Cancelled", "AbortError")), "cancelled");
  assert.equal(classifyRequestFailure(http(429)), "rate-limited");
  assert.equal(classifyRequestFailure(http(503)), "http-server");
  assert.equal(classifyRequestFailure(http(404)), "http-client");
  assert.equal(classifyRequestFailure(new SyntaxError("bad JSON")), "invalid-json");
  assert.equal(classifyRequestFailure(new TypeError("network")), "network");
});

test("request failure presentation distinguishes retryable categories", () => {
  const functionSource = extractFunction(dashboardSource, "requestFailurePresentation");
  const requestFailurePresentation = vm.runInNewContext(`(${functionSource})`);

  assert.equal(requestFailurePresentation("timeout", new Error()).retryable, true);
  assert.equal(requestFailurePresentation("http-client", new Error("HTTP 404")).retryable, false);
  assert.equal(requestFailurePresentation("no-usable-data", new Error("empty")).retryable, false);
});

test("market normalization returns rows and quality counts", () => {
  const functionSource = extractFunction(dashboardSource, "normalizeMarketData");
  const normalizeMarketData = vm.runInNewContext(`(${functionSource})`);
  const result = normalizeMarketData(
    {
      refRates: [
        {
          effectiveDate: "2026-12-03",
          type: "SOFR",
          percentRate: "3.93",
          average30day: "3.93574",
        },
        {
          effectiveDate: "2026-12-04",
          type: "SOFR",
          average30day: "3.93536",
        },
      ],
    },
    "2026-12-01",
    "2026-12-04",
  );

  assert.deepEqual(JSON.parse(JSON.stringify(result.rows)), [
    { date: "2026-12-03", sofr: 3.93, avg: 3.93574 },
    { date: "2026-12-04", avg: 3.93536 },
  ]);
  assert.deepEqual(JSON.parse(JSON.stringify(result.quality)), {
    rawRecordCount: 2,
    normalizedDateCount: 2,
    sofrObservationCount: 1,
    averageObservationCount: 2,
    commonDateCount: 1,
    invalidDateCount: 0,
    invalidNumberCount: 0,
    duplicateRecordCount: 0,
    outsideRangeCount: 0,
  });
});

test("market normalization counts and excludes invalid or out-of-range records", () => {
  const functionSource = extractFunction(dashboardSource, "normalizeMarketData");
  const normalizeMarketData = vm.runInNewContext(`(${functionSource})`);
  const result = normalizeMarketData(
    {
      refRates: [
        { effectiveDate: "not-a-date", type: "SOFR", percentRate: "3.90" },
        { effectiveDate: "2026-11-30", type: "SOFR", percentRate: "3.91" },
        { effectiveDate: "2026-12-03", type: "SOFR", percentRate: "bad" },
        { effectiveDate: "2026-12-03", type: "SOFR", percentRate: "3.92" },
        { effectiveDate: "2026-12-03", type: "SOFR", percentRate: "3.93" },
      ],
    },
    "2026-12-01",
    "2026-12-04",
  );

  assert.deepEqual(JSON.parse(JSON.stringify(result.rows)), [{ date: "2026-12-03", sofr: 3.93 }]);
  assert.equal(result.quality.rawRecordCount, 5);
  assert.equal(result.quality.invalidDateCount, 1);
  assert.equal(result.quality.outsideRangeCount, 1);
  assert.equal(result.quality.invalidNumberCount, 1);
  assert.equal(result.quality.duplicateRecordCount, 1);
});

test("market normalization handles missing and empty refRates", () => {
  const functionSource = extractFunction(dashboardSource, "normalizeMarketData");
  const normalizeMarketData = vm.runInNewContext(`(${functionSource})`);

  for (const responseData of [{}, { refRates: [] }, { refRates: null }]) {
    const result = normalizeMarketData(responseData, "2026-12-01", "2026-12-04");
    assert.deepEqual(JSON.parse(JSON.stringify(result.rows)), []);
    assert.equal(result.quality.rawRecordCount, 0);
    assert.equal(result.quality.normalizedDateCount, 0);
  }
});

test("missing calendar returns an invalid validation result with no full-close dates", () => {
  const validateSource = extractFunction(dashboardSource, "validateHolidayCalendar");
  const validateHolidayCalendar = vm.runInNewContext(`(${validateSource})`);
  const result = validateHolidayCalendar(undefined);
  assert.equal(result.valid, false);
  assert.equal(result.fullCloseDates.size, 0);
  assert.match(result.errors.join(" "), /did not define window\.SIFMA_US_HOLIDAYS/);
});

test("missing calendar fallback is visible and uses weekend-only publication logic", () => {
  assert.match(dashboardSource, /Publication dates will account for weekends only\./);
  const fallbackFullCloseDates = new Set();
  function fallbackNextPublicationDay(dateString) {
    const date = new Date(`${dateString}T12:00:00Z`);
    do {
      date.setUTCDate(date.getUTCDate() + 1);
    } while (
      date.getUTCDay() === 0 ||
      date.getUTCDay() === 6 ||
      fallbackFullCloseDates.has(iso(date))
    );
    return iso(date);
  }
  assert.equal(fallbackNextPublicationDay("2026-12-04"), "2026-12-07");
  assert.equal(fallbackNextPublicationDay("2026-12-24"), "2026-12-25");
});

test("generator output exactly matches the loaded calendar", () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), "sofr-calendar-test-"));
  const output = path.join(directory, "sifma-us-holidays.json");
  try {
    execFileSync(
      process.execPath,
      [path.join(root, "scripts", "generate-holiday-json.mjs"), output],
      {
        cwd: root,
        stdio: "pipe",
      },
    );
    const generated = JSON.parse(fs.readFileSync(output, "utf8"));
    assert.deepEqual(generated, JSON.parse(JSON.stringify(calendar)));
    assert.equal(fs.readFileSync(output, "utf8").endsWith("\n"), true);
  } finally {
    fs.rmSync(directory, { recursive: true, force: true });
  }
});

test("2028 recommendations distinguish full closes from early closes", () => {
  const year = calendar.events.filter((event) => event.date.startsWith("2028-"));
  assert.equal(year.filter((event) => event.recommendation === "full-close").length, 12);
  assert.equal(year.filter((event) => event.recommendation === "early-close").length, 4);
  assert.equal(fullCloseDates.has("2028-04-14"), true);
  assert.equal(fullCloseDates.has("2028-04-13"), false);
  assert.equal(fullCloseDates.has("2028-11-23"), true);
  assert.equal(fullCloseDates.has("2028-11-24"), false);
  assert.equal(fullCloseDates.has("2028-01-01"), true);
  assert.equal(fullCloseDates.has("2028-11-10"), false);
  assert.equal(year.filter((event) => event.date === "2028-01-01").length, 1);
  assert.equal(fullCloseDates.has("2028-11-11"), true);
  assert.equal(
    year.some((event) => event.date === "2028-12-22"),
    false,
  );
  assert.equal(
    year.some((event) => event.date === "2028-12-29"),
    false,
  );
  assert.ok(
    calendar.events.some(
      (event) => event.date === "2027-12-31" && event.recommendation === "early-close",
    ),
  );
  assert.ok(
    year
      .filter((event) => event.recommendation === "early-close")
      .every((event) => event.closeTimeEastern === "14:00"),
  );
});
