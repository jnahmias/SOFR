#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const repositoryRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourcePath = path.join(repositoryRoot, "sifma-us-holidays.js");
const outputPath = process.argv[2]
  ? path.resolve(process.argv[2])
  : path.join(repositoryRoot, "dist", "sifma-us-holidays.json");

const source = fs.readFileSync(sourcePath, "utf8");
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(source, sandbox, { filename: sourcePath, timeout: 1_000 });

const calendar = sandbox.window.SIFMA_US_HOLIDAYS;
if (!calendar || typeof calendar !== "object") {
  throw new Error("sifma-us-holidays.js did not define window.SIFMA_US_HOLIDAYS.");
}
if (calendar.schemaVersion !== 1) {
  throw new Error(`Unsupported schemaVersion: ${calendar.schemaVersion}.`);
}
if (calendar.calendarId !== "SIFMA-US-FIXED-INCOME") {
  throw new Error(`Unexpected calendarId: ${calendar.calendarId}.`);
}
if (calendar.coverage?.firstYear !== 2015 || calendar.coverage?.lastYear < 2027) {
  throw new Error("Calendar coverage must span 2015 through at least 2027.");
}
if (!Array.isArray(calendar.events) || calendar.events.length === 0) {
  throw new Error("Calendar events must be a non-empty array.");
}

const seen = new Set();
let previousDate = "";
for (const [index, event] of calendar.events.entries()) {
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(event.date ?? "") ||
    Number.isNaN(Date.parse(`${event.date}T12:00:00Z`))
  ) {
    throw new Error(`Invalid event date at index ${index}.`);
  }
  if (!["full-close", "early-close"].includes(event.recommendation)) {
    throw new Error(`Invalid recommendation at ${event.date}.`);
  }
  if (
    event.recommendation === "early-close" &&
    !/^\d{2}:\d{2}$/.test(event.closeTimeEastern ?? "")
  ) {
    throw new Error(`Early close missing closeTimeEastern at ${event.date}.`);
  }
  const key = `${event.date}|${event.recommendation}`;
  if (seen.has(key)) throw new Error(`Duplicate recommendation: ${key}.`);
  seen.add(key);
  if (event.date < previousDate) throw new Error("Events are not sorted by date.");
  previousDate = event.date;
}

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, `${JSON.stringify(calendar, null, 2)}\n`, "utf8");
console.log(`Generated ${outputPath} with ${calendar.events.length} events.`);
