# SOFR Dashboard

A dependency-free, standalone HTML dashboard that retrieves official Secured Overnight Financing Rate (SOFR) data from the Federal Reserve Bank of New York and compares daily SOFR with the official compounded 30-Day Average SOFR.

The dashboard runs directly from a local `file://` URL. It requires no installation, web server, Node.js runtime, package manager, build process, external JavaScript framework, or CDN.

## Contents

- [Purpose](#purpose)
- [Project roadmap](#project-roadmap)
- [Key features](#key-features)
- [Quick start](#quick-start)
- [Data source and definitions](#data-source-and-definitions)
- [Date conventions](#date-conventions)
- [Dashboard controls](#dashboard-controls)
- [Architecture](#architecture)
- [Browser and CORS requirements](#browser-and-cors-requirements)
- [Data processing](#data-processing)
- [Freshness indicator](#freshness-indicator)
- [Exports](#exports)
- [Holiday calendar and JSON distribution](#holiday-calendar-and-json-distribution)
- [Testing and validation](#testing-and-validation)
- [Troubleshooting](#troubleshooting)
- [Repository workflow](#repository-workflow)
- [Source style and formatting](#source-style-and-formatting)
- [Operational maintenance](#operational-maintenance)
- [Security and privacy](#security-and-privacy)
- [Roadmap](#roadmap)
- [Limitations](#limitations)
- [Disclaimer](#disclaimer)

## Purpose

This project provides a transparent way to:

- View daily SOFR and the official 30-Day Average SOFR on one time-series chart.
- Distinguish the daily rate's effective date from its publication date.
- See whether current overnight SOFR is above or below its recent compounded average.
- Export displayed observations for analysis in Excel or another data tool.
- Save the chart as a portable SVG vector image.
- Preserve an auditable implementation that can be reviewed without a framework or build tool.

## Project roadmap

The project implementation sequence, acceptance criteria, phase maturity gates, and future coding
session checklist are maintained in [`Roadmap.md`](Roadmap.md).

Use the roadmap to select the next eligible task and to record completed, deferred, blocked, or
reordered work. Keep detailed operating instructions in this README; keep priorities, dependencies,
and maturity criteria in the roadmap.

## Key features

- Single standalone HTML file: `sofr-dashboard.html`
- Plain JavaScript, embedded CSS, and native SVG
- Direct request to the New York Fed Markets API
- Daily SOFR and official compounded 30-Day Average SOFR
- 3-month, 1-year, 3-year, and 5-year presets
- Custom start and end dates
- Latest-value metric tiles
- Common-date spread in basis points
- Data retrieval timestamp
- Data-freshness indicator
- Interactive crosshair and tooltip
- CSV download for the selected range
- Native SVG chart export
- CORS, network, HTTP, JSON, and data-validation diagnostics
- SIFMA-aware publication-date calculations for 2015-2028
- Stable machine-readable holiday JSON release assets
- Automated regression tests in GitHub Actions
- Official New York Fed source link
- No cookies, analytics, credentials, or local storage

## Quick start

1. Download `sofr-dashboard.html`.
2. Save it anywhere on your computer.
3. Double-click the file.
4. Open it in Microsoft Edge or Mozilla Firefox.
5. Confirm that the address begins with `file:///`.

The dashboard automatically retrieves the latest year of available data. No installation is required.

### Optional local HTTP server

A server is not required under the currently tested New York Fed CORS policy. If a browser or enterprise security policy restricts local-file requests, serve the file locally with Python:

```powershell
py -m http.server 8000
```

Then open:

```text
http://localhost:8000/sofr-dashboard.html
```

## Data source and definitions

### Official source

The dashboard calls the Federal Reserve Bank of New York Markets API:

```text
https://markets.newyorkfed.org/api/rates/secured/all/search.json
```

The request includes:

```text
startDate=YYYY-MM-DD
endDate=YYYY-MM-DD
type=rate
```

Official references:

- [Secured Overnight Financing Rate Data](https://www.newyorkfed.org/markets/reference-rates/sofr)
- [New York Fed Markets API documentation](https://markets.newyorkfed.org/static/docs/markets-api.html)

### Business definitions

**Daily SOFR** is a broad measure of the cost of borrowing cash overnight collateralized by U.S. Treasury securities.

**30-Day Average SOFR** is the New York Fed's official compounded average of SOFR over a rolling 30-calendar-day period. It is not a simple arithmetic mean of the business-day observations shown in the chart.

**Daily SOFR vs. 30-Day Average** is:

```text
Daily SOFR - 30-Day Average SOFR
```

The result is displayed in basis points. A positive value means daily SOFR is above the recent compounded average. A negative value means it is below the recent compounded average. The spread is descriptive, not a forecast or a separate borrowing rate.

## Date conventions

Daily SOFR and the SOFR Average do not use identical date labels:

- Daily SOFR is labeled by its **effective date** and is normally published at approximately 8:00 a.m. ET on the following U.S. business day.
- The 30-Day Average is labeled by its **value date** and is published on that business day.
- The spread uses the latest date on which both daily SOFR and the 30-Day Average are available.

Example:

| Item                                  | Date             |
| ------------------------------------- | ---------------- |
| Daily SOFR effective date             | December 3, 2026 |
| Daily SOFR publication date           | December 4, 2026 |
| 30-Day Average value/publication date | December 4, 2026 |
| Latest common-date spread             | December 3, 2026 |

Publication-date labels use `sifma-us-holidays.js`, an accompanying classic script containing SIFMA U.S. fixed-income recommendations from 2015 through 2028. Full-close recommendations suppress a publication date; early closes remain available as provenance but do not suppress publication. The New York Fed data remains authoritative.

## Dashboard controls

### Date range

Use a preset or select custom dates:

- `3M`: approximately 92 calendar days
- `1Y`: 365 calendar days
- `3Y`: 1,095 calendar days
- `5Y`: 1,826 calendar days

Choose **Update** after changing custom dates.

### Metric tiles

The dashboard displays:

1. **Latest SOFR**: most recent row containing a valid daily SOFR value.
2. **30-Day Average**: most recent row containing a valid `average30day` value.
3. **Daily SOFR vs. 30-Day Average**: spread on the latest date containing both values.

The first two metrics are selected independently because the combined API response may end with a value-date record containing the 30-Day Average but no daily SOFR value.

### Interactive chart

Move the pointer across the chart to see:

- Observation date
- Daily SOFR
- 30-Day Average SOFR
- Common-date difference in basis points

## Architecture

```text
sofr-dashboard.html
├── Semantic HTML
├── Embedded CSS
├── Plain JavaScript
├── Native SVG chart
└── Direct New York Fed API request
```

There are no runtime dependencies on Node.js, npm, Vite, React, D3, Chart.js, Tailwind CSS, or a CDN.

### Request flow

```text
Local HTML file
    │
    │ HTTPS GET, CORS mode, credentials omitted
    ▼
New York Fed Markets API
    │
    │ JSON refRates response
    ▼
Normalize by effectiveDate
    │
    ├── Daily SOFR: percentRate
    └── 30-Day Average: average30day
    │
    ▼
Metrics, SVG chart, CSV export, and diagnostics
```

### Request lifecycle and failure handling

Only the newest range request may update the dashboard. Starting a request aborts the previous
request and advances an internal sequence number; a response is applied only while its sequence
remains active. Aborted requests are silent and do not clear valid data or update metrics, chart,
freshness, provenance, or retrieval timestamps.

Requests time out after 20 seconds. Failures are classified as cancellation, timeout, network,
client HTTP error, rate limiting, server HTTP error, invalid JSON, or no usable data. Retry is
offered for timeout, network, HTTP 429, HTTP 5xx, and invalid-JSON failures. HTTP client errors and
empty usable datasets require a date-range or request correction instead of an unchanged retry.

## Browser and CORS requirements

Local `file://` access has been tested successfully in Microsoft Edge and Mozilla Firefox. The tested New York Fed response allowed the opaque local-file origin with:

```http
Access-Control-Allow-Origin: null
```

The dashboard uses:

```javascript
fetch(url, {
  method: "GET",
  mode: "cors",
  credentials: "omit",
});
```

CORS policy is controlled by the New York Fed and can change. If a browser blocks a response at the CORS boundary, JavaScript cannot read its HTTP status or response headers. Use the browser's Developer Tools **Console** and **Network** panels for complete diagnostics.

The repository also includes `nyfed-file-cors-browser-test.html`, a focused browser test for local-file API access.

## Data processing

The dashboard:

1. Sends one request to the secured-rates `all/search.json` endpoint.
2. Reads the `refRates` array.
3. Groups records by `effectiveDate`.
4. Extracts daily SOFR from `percentRate` when the record identifies SOFR.
5. Extracts the official 30-Day Average from `average30day`.
6. Preserves missing values as missing.
7. Sorts normalized rows in ascending date order.
8. Selects latest valid observations independently for each metric.

The dashboard does not carry forward a prior daily SOFR value, recalculate the official average, replace missing values with zero, or infer SOFR from another benchmark.

## Freshness indicator

The toolbar classifies the latest SOFR Average value date relative to the current date in New York:

| Status              | Meaning                                                   |
| ------------------- | --------------------------------------------------------- |
| Current             | Latest average value date is today                        |
| Publication pending | Latest value date is one to three calendar days behind    |
| Possibly stale      | Latest value date is more than three calendar days behind |
| No average data     | Selected range contains no 30-Day Average value           |

Freshness calculations use weekends and maintained SIFMA full-close dates within the 2015-2028 coverage window. The dashboard warns when the expected date falls outside that range or when the calendar is missing or invalid. Consider publication timing and unscheduled delays before treating data as stale.

## Exports

### CSV

**Download CSV** exports normalized observations for the selected range:

```csv
effective_or_value_date,daily_sofr_percent,average_30day_percent
2026-12-03,3.93,3.93574
2026-12-04,,3.93536
```

The export uses UTF-8 with a byte-order mark for Excel compatibility, preserves missing official values as blank, and includes the selected date range in the filename.

### SVG

**Save chart as SVG** downloads the rendered chart as a vector image. It preserves axes, grid lines, series paths, SOFR area shading, the selected date range, and basic embedded font styling.

## Holiday calendar and JSON distribution

### Runtime calendar

`sofr-dashboard.html` loads `sifma-us-holidays.js` as a classic sibling script so the dashboard continues to work through `file://` without a local HTTP server. The file defines `window.SIFMA_US_HOLIDAYS` and includes:

- Schema and calendar identifiers
- SIFMA source URLs and review date
- Coverage metadata for 2015-2028
- Full-close recommendations
- Early-close recommendations and Eastern close times
- Historical exception notes

The dashboard validates the calendar before use. If validation fails, it displays a warning and falls back to weekend-only publication-date calculations.

### Stable JSON data release

GitHub Actions generates deterministic JSON from the authoritative JavaScript file and publishes it to the mutable `data` release:

- [sifma-us-holidays.json](https://github.com/jnahmias/SOFR/releases/download/data/sifma-us-holidays.json)
- [sifma-us-holidays.json.sha256](https://github.com/jnahmias/SOFR/releases/download/data/sifma-us-holidays.json.sha256)
- [sifma-us-holidays.manifest.json](https://github.com/jnahmias/SOFR/releases/download/data/sifma-us-holidays.manifest.json)

The workflow runs when the calendar source, generator, or workflow changes; every Monday at 11:17 UTC; and on manual dispatch. The canonical JSON remains deterministic. The separate manifest records source commit, generation timestamp, checksum, and workflow-run URL.

Source hierarchy:

```text
Maintained runtime source:
  sifma-us-holidays.js

Runtime consumer:
  sofr-dashboard.html

Deterministic generated distribution:
  data release / sifma-us-holidays.json

Integrity:
  sifma-us-holidays.json.sha256

Provenance:
  sifma-us-holidays.manifest.json
```

A weekly workflow republishes and verifies the maintained data. It does not scrape or infer changes from the SIFMA website.

## Testing and validation

### Automated tests

The repository uses Node.js built-in tests and requires no npm packages:

```bash
node --test tests/*.test.mjs
```

The suite verifies:

- Calendar schema, identifier, and 2015-2028 coverage
- Runtime object freezing
- ISO dates, sorting, allowed recommendation types, and uniqueness
- Early-close Eastern times
- 2026 Good Friday early-close-only treatment
- 2027 Good Friday full-close treatment
- Ordinary, weekend, full-close, and early-close publication-date behavior
- Classic sibling-script dashboard integration
- Byte-content equivalence between the loaded calendar object and generated JSON
- Embedded dashboard JavaScript syntax

`.github/workflows/test.yml` runs the tests on pushes to `main`, pull requests, and manual dispatch with read-only repository permissions.

### Formatting validation

The fast CI workflow runs the pinned formatter without a package lockfile:

```bash
npx --yes prettier@3.7.4 --check \
  sofr-dashboard.html \
  sifma-us-holidays.js \
  scripts/*.mjs \
  tests/*.mjs \
  .github/workflows/*.yml
```

This step requires npm registry availability in CI but does not add a dashboard runtime dependency.

### Manual validation

Recommended verification after each change:

1. Parse the HTML structure.
2. Extract the embedded JavaScript.
3. Run a JavaScript syntax check.
4. Verify required controls and identifiers.
5. Test representative New York Fed response shapes.
6. Confirm latest-value selection when the final row contains only one series.
7. Open the dashboard through `file://` in Edge and Firefox.
8. Confirm CSV and SVG downloads.
9. Inspect browser Console and Network panels for errors.
10. Verify the release Git bundle.

Example development-time syntax check:

```bash
node --check extracted-dashboard.js
```

Node.js is useful for validation only. It is not required to run the dashboard.

## Troubleshooting

### Cross-origin or network request failed

Possible causes include a New York Fed CORS-policy change, browser or enterprise security control, DNS/TLS/proxy/VPN/firewall failure, browser extension, or offline device.

Actions:

1. Select **Show debugging details**.
2. Open Developer Tools.
3. Inspect **Console** and **Network**.
4. Open the exact API request using the dashboard link.
5. Run `nyfed-file-cors-browser-test.html`.
6. If necessary, serve the file from `http://localhost`.

### Latest SOFR date appears one day behind

This is normally expected. Daily SOFR is labeled by its effective date and published on the following business day.

### SOFR and the 30-Day Average show different latest dates

This is also expected. The average uses its value date; daily SOFR uses its prior-business-day effective date.

### Spread is blank

The selected range must contain at least one date with both values. Expand the date range if necessary.

### CSV opens in one Excel column

Confirm that the system's regional list separator and Excel import settings accept commas, or use Excel's **Data > From Text/CSV** workflow.

## Repository workflow

Authoritative repository:

- [jnahmias/SOFR](https://github.com/jnahmias/SOFR)

### Clone

```bash
git clone https://github.com/jnahmias/SOFR.git
cd SOFR
```

### Apply a prepared patch while preserving commit metadata

```bash
git switch main
git pull --ff-only
git am --3way 0001-add-comprehensive-project-readme.patch
```

Review:

```bash
git show --stat
git show
```

Push:

```bash
git push origin main
```

### Release bundle

The repository includes a release Git bundle intended to track `main`.

Create and verify it after accepted changes:

```bash
git bundle create SOFR.bundle main
git bundle verify SOFR.bundle
```

## Source style and formatting

Repository source follows the standards in [`STYLE.md`](STYLE.md). The policy defines HTML,
CSS, JavaScript, JSON, YAML, Markdown, Git, and review conventions, including:

- 2-space indentation and LF line endings
- 100-character preferred line width
- Expanded HTML, CSS, and JavaScript rather than compressed source
- JavaScript semicolons, double quotes, trailing commas, and required control-flow braces
- One CSS declaration per line
- Prettier-compatible deterministic formatting
- Isolated formatting-only commits with behavioral validation

The mechanical formatter configuration is stored in `.prettierrc.json`; generated and binary
artifacts are excluded through `.prettierignore`. Prettier is a development tool only and does
not change the dashboard's dependency-free runtime.

Check formatting with the pinned formatter version:

```bash
npx prettier@3.7.4 --check .
```

Apply formatting with:

```bash
npx prettier@3.7.4 --write .
```

Do not combine a whole-file reformat with a functional change. The initial reformat of
`sofr-dashboard.html` should be a dedicated behavior-neutral commit, followed by regenerated
feature patches against the formatted source.

## Operational maintenance

Review at least annually and after material upstream changes:

- New York Fed API endpoint and response schema
- CORS behavior for `Origin: null`
- SOFR publication conventions
- SIFMA U.S. government-securities market holiday schedule
- Browser compatibility
- Freshness thresholds
- Official source URLs
- Release bundle alignment with `main`
- Stable JSON release asset, checksum, and manifest verification
- Automated test workflow status

When extending the publication calendar, update its source metadata, covered years, last-reviewed date, full-close and early-close treatment, regression fixtures, and generated release assets.

### Holiday JSON provenance

The publication workflow captures `git rev-parse HEAD` after checking out `main` and writes that
exact revision to the release manifest. This avoids attributing scheduled or manually dispatched
builds to an event SHA that differs from the checked-out source. The workflow verifies the manifest
value before publication.

### SIFMA source monitoring

The `Monitor SIFMA calendar sources` workflow runs every Monday at 12:41 UTC and can also be started
manually. It retrieves the official SIFMA Holiday Schedule and U.S. Holiday Archive, normalizes page
text, computes SHA-256 fingerprints, and compares them with the artifact from the previous successful
monitor run. It is an advisory control only: it never changes `sifma-us-holidays.js` and does not
establish that a detected page difference is a calendar change.

#### Operational assumptions and dependencies

- GitHub Actions must be enabled for the repository.
- The hosted runner must reach `https://www.sifma.org` and `https://api.github.com` over HTTPS.
- The workflow uses the GitHub CLI (`gh`) and Node.js provided by `ubuntu-latest`.
- Workflow permissions must allow `actions: read`, `contents: read`, and `issues: write`.
- The repository must contain a `maintenance` issue label, or the first issue-creation attempt with
  that label will fail. Create it with `gh label create maintenance --color 6f42c1` if needed.
- The previous successful `sifma-source-monitor` artifact is the comparison baseline and is retained
  for 90 days. The first run, or a run after baseline expiry, establishes a baseline without opening
  a content-change issue.
- The monitor depends on the two official SIFMA URLs remaining publicly accessible. Authentication,
  CAPTCHA, bot protection, significant client-side rendering, or page restructuring may require
  extractor maintenance.
- Normalized output shorter than 500 characters is treated as extraction failure rather than a
  schedule change.

#### Outputs and issue behavior

Each run uploads `report.json`, `current.txt`, and `archive.txt` in the
`sifma-source-monitor` artifact. Exit status `0` means baseline or unchanged, `2` means normalized
content changed, and `1` means retrieval or extraction failed. Content changes open or update a
review issue; failures use a separate maintenance issue and explicitly avoid claiming that the
calendar changed.

#### Troubleshooting and remediation

- **Approved baseline missing or incomplete:** inspect `data/sifma-approved-sources.json`; do not
  substitute the latest successful workflow artifact. Review the current and archive source excerpts
  before recording their fingerprints in a separate approval commit.
- **Issue creation fails with a missing label:** create the `maintenance` label, then rerun the
  failed workflow.
- **HTTP 403 or 429 from SIFMA:** inspect the uploaded logs, wait for the remote restriction to clear,
  and rerun manually. If persistent, review the user agent and access policy; do not add bypass logic.
- **Extraction result below 500 characters:** download the workflow artifact, compare the normalized
  text with the live page, and update `normalizeSourceHtml()` or the extraction guard if SIFMA changed
  its page structure.
- **Repeated content-change issue after a presentation-only redesign:** compare `current.txt` and
  `archive.txt` with the previous artifact. Update normalization only when the differing content is
  demonstrably non-semantic, then add a regression test before accepting the new baseline.
- **A genuine schedule revision is found:** verify it against the official SIFMA pages, update
  `sifma-us-holidays.js` and its `reviewedDate`, add or update regression tests, run the formatting and
  Node.js test suites, and document the source change in the commit message.
- **The workflow cannot download the prior artifact:** verify `actions: read`, the workflow filename,
  artifact name, and run retention. A new successful run can establish a replacement baseline, but
  maintainers should first confirm why the prior baseline disappeared.

The monitor compares against `data/sifma-approved-sources.json`, not the previous successful run.
The baseline is deliberately partial: only the last known pre-change `current` fingerprint was
available when approval tracking was introduced. The `archive` fingerprint must be reviewed and
added by a maintainer; until then the monitor reports `missing-baseline` for that source.

To approve a change, compare the current and prior normalized excerpts, verify any actual calendar
changes against official SIFMA guidance, update `sifma-us-holidays.js` and tests if necessary, then
commit the reviewed fingerprints to `data/sifma-approved-sources.json`. Include the source review
and reason in the commit message. Do not copy new fingerprints into the baseline merely to silence
an issue. Once the new baseline is pushed, rerun the monitor and close the review issue manually.

The monitor intentionally requires human review. Do not modify the workflow to publish calendar
changes automatically.

## Security and privacy

The dashboard:

- Sends requests only to the configured New York Fed API endpoint.
- Does not send credentials.
- Does not collect personal information.
- Does not use cookies, analytics, or trackers.
- Does not use local storage or IndexedDB.
- Does not execute third-party scripts.

Review changes to the API host, links, or export behavior before distribution in a controlled environment.

## Roadmap

Active priorities and maturity criteria are maintained in [`Roadmap.md`](Roadmap.md). That file is
the authoritative checklist for future implementation sessions; this README documents current
operation and maintenance procedures.

Phase 1 is complete: repository formatting, workflow provenance, request sequencing, failure
classification, formatting enforcement, and advisory SIFMA monitoring are implemented.

## Limitations

- Availability depends on the New York Fed API and its CORS policy.
- Holiday-calendar coverage currently ends on December 31, 2028.
- SIFMA recommendations are advisory and can be revised or supplemented by unscheduled changes.
- The weekly JSON workflow republishes maintained data but does not scrape the SIFMA website for source changes.
- The dashboard does not forecast SOFR, FOMC decisions, or loan repricing.
- The spread is descriptive and is not investment or lending advice.
- Browser-exposed response headers may be limited by CORS.
- Historical values may be revised by the source.

## Disclaimer

This project is independent and is not affiliated with, endorsed by, or maintained by the Federal Reserve Bank of New York, the Federal Reserve Board, or SIFMA.

The dashboard is provided for informational and analytical purposes. Verify material calculations and decisions against official source data and applicable contract definitions.

### 2028 calendar source review

SIFMA published the 2028 U.S. fixed-income holiday recommendations on December 17, 2026.
The user-supplied SIFMA HTML includes the U.S. 2028 records in its Next.js hydration
payload (`72`, `ab` through `b2`). The 2028 data records 12 named full-close holidays
and four 2:00 p.m. Eastern early closes. New Year's Day on Saturday,
January 1, 2028 is retained as a published holiday, without inferring a weekday
substitute. Veterans Day is retained on Saturday,
November 11, 2028, exactly as listed by SIFMA; no Friday November 10 substitution
is inferred. The Saturday entry has no additional effect on business-day calculations.
No December 22 or December 29, 2028 early close is published. The early close on
December 31, 2027 remains in the calendar under the 2027/2028 New Year's entry.

This commit changes calendar data, not the approved monitoring fingerprint.
Review and approve `data/sifma-approved-sources.json` separately using the normalized
source-monitor output; do not treat a successful monitoring run as approval.
