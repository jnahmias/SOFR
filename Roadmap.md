# SOFR Dashboard Roadmap

## Purpose

This roadmap is the authoritative implementation plan and maturity checklist for the SOFR
Dashboard. It is intended to:

- Guide future coding sessions in dependency order.
- Preserve architectural and governance decisions.
- Separate required work from optional enhancements.
- Provide objective exit criteria for each project phase.
- Prevent completed work from remaining in the active roadmap.

Update this file when work is completed, deferred, reordered, or materially rescoped. Keep detailed
operational instructions in `README.md`; use this file for priorities, dependencies, acceptance
criteria, and maturity status.

## Governing principles

1. Governance and source integrity precede presentation enhancements.
2. Correctness and auditability precede additional analytical context.
3. Runtime operation must remain compatible with direct `file://` use.
4. Runtime dependencies remain zero unless an explicit architecture decision changes that goal.
5. Development-only tooling may be added when it does not affect dashboard distribution.
6. External datasets require official sources, review dates, validation, and maintenance procedures.
7. Functional changes, refactoring, formatting, tests, and documentation should remain separate
   commits when practical.
8. Commit subjects and body lines follow the repository's 100-character width policy.
9. GitHub Actions may continue using maintained major-version tags. Pinning actions to commit SHAs is
   deferred because the current approach is not considered a material project risk.

## Status conventions

Use these markers consistently:

- `[ ]` Not started
- `[~]` In progress
- `[x]` Completed
- `[-]` Deferred or intentionally excluded
- `[!]` Blocked or requires a decision

When checking an item, add the implementing commit ID or pull request where useful.

# Phase 1: repository and runtime correctness

## 1. Cleanup formatting debt

- [x] Format repository support files covered by the active style policy.
- [x] Keep the cleanup behavior-neutral and isolated from functional changes.
- [x] Confirm the selected formatting inventory is explicit and stable.
- [x] Exclude generated, binary, release, and downloaded artifacts.

### Target formatting inventory

```text
sofr-dashboard.html
sifma-us-holidays.js
scripts/*.mjs
tests/*.mjs
.github/workflows/*.yml
```

### Exit criteria

```bash
npx --yes prettier@3.7.4 --check \
  sofr-dashboard.html \
  sifma-us-holidays.js \
  scripts/*.mjs \
  tests/*.mjs \
  .github/workflows/*.yml
```

- [x] The command succeeds without modifying files.
- [x] Existing Node.js tests continue to pass.
- [x] `git diff --check` reports no errors.

## 2. Fix JSON workflow source-commit provenance

- [x] Capture the actual checked-out commit with `git rev-parse HEAD` after checkout.
- [x] Use the captured commit in `sifma-us-holidays.manifest.json`.
- [x] Stop using event-scoped `${{ github.sha }}` as the source revision.
- [x] Print the checked-out and manifest commits before publication.
- [x] Verify push, schedule, and `workflow_dispatch` runs.

### Exit criteria

```text
manifest.sourceCommit == git rev-parse HEAD
```

- [x] The equality holds for all supported workflow triggers.
- [x] Generated JSON remains deterministic.
- [x] The source commit is preserved in the provenance manifest, not the canonical JSON payload.

## 3. Prevent stale API responses from replacing current data

- [x] Add an `AbortController` for the active New York Fed request.
- [x] Add a monotonically increasing request sequence.
- [x] Abort an earlier request when a new range is requested.
- [x] Ignore any response whose sequence is no longer active.
- [x] Ensure a cancelled request does not clear or replace valid displayed data.
- [x] Ensure a cancelled request does not update metrics, chart, freshness, provenance, or timestamps.

### Required tests

- [x] Current request sequence is accepted.
- [x] Stale request sequence is rejected.
- [x] Cancellation is not presented as an API failure.
- [x] A later request remains authoritative when an earlier request finishes last.

## 4. Classify API timeouts, failures, and retryable responses

- [x] Add a 20-second request timeout.
- [x] Distinguish cancellation from timeout.
- [x] Define structured failure categories.

### Required categories

```text
cancelled
timeout
network
http-client
rate-limited
http-server
invalid-json
no-usable-data
```

### Retry policy

| Category       | User guidance                                               | Retry offered |
| -------------- | ----------------------------------------------------------- | ------------: |
| Cancelled      | No visible failure                                          |            No |
| Timeout        | Request exceeded the configured limit                       |           Yes |
| Network        | Check connectivity, proxy, VPN, firewall, or browser policy |           Yes |
| HTTP 429       | New York Fed endpoint may be rate-limiting                  |           Yes |
| HTTP 500-599   | Upstream service failure                                    |           Yes |
| HTTP 400-499   | Review request dates and parameters                         |   Conditional |
| Invalid JSON   | Response could not be interpreted                           |           Yes |
| No usable data | Broaden the selected date range                             |            No |

### Exit criteria

- [x] Each category has deterministic tests.
- [x] Diagnostic details retain the request URL and applicable HTTP status.
- [x] Retry guidance matches the category.
- [x] Aborted requests remain silent.

## 5. Add CI formatting enforcement without a lockfile

- [x] Add `npx --yes prettier@3.7.4 --check` to the fast CI job.
- [x] Use the explicit formatting inventory from Phase 1.1.
- [x] Run formatting before Node.js tests and embedded-script syntax validation.
- [x] Document that CI requires npm registry availability for the formatter step.

### Exit criteria

- [x] A deliberate formatting violation fails CI.
- [x] A formatter-clean branch passes CI.
- [x] Dashboard runtime requirements remain unchanged.

## 6. Monitor official SIFMA calendar sources

- [x] Add a read-only scheduled workflow for the current SIFMA Holiday Schedule.
- [x] Monitor the SIFMA U.S. Holiday Archive.
- [x] Extract only the U.S. fixed-income schedule content.
- [x] Normalize presentation-only whitespace before comparison.
- [x] Store or compare a normalized fingerprint.
- [x] Upload retrieved excerpts as workflow artifacts.
- [x] Open or update one GitHub issue when a difference is detected.
- [x] Distinguish a source-content change from extraction or page-structure failure.
- [x] Never modify `sifma-us-holidays.js` automatically.

### Workflow permissions

```yaml
permissions:
  contents: read
  issues: write
```

### Exit criteria

- [x] An unchanged page produces no new issue.
- [x] A simulated schedule change produces a review issue.
- [x] A simulated extraction failure produces a maintenance issue with different wording.
- [x] The issue includes source URL, detection time, previous fingerprint, current fingerprint, and
      workflow-run URL.
- [x] Human review remains required before changing maintained calendar data.

## 7. Update README and operational procedures

- [x] Document request cancellation and stale-response protection.
- [x] Document timeout and failure categories.
- [x] Document retry behavior.
- [x] Document the CI formatting command and inventory.
- [x] Document SIFMA monitoring cadence and human-review procedure.
- [x] Document calendar extension beyond 2027.
- [x] Document JSON workflow source-commit semantics.
- [x] Update the test count and validation commands.
- [x] Remove implemented items from the README roadmap.

## Phase 1 maturity gate

- [x] Formatting is clean locally and in CI.
- [x] JSON manifest provenance matches the checked-out revision.
- [x] Stale responses cannot update the UI.
- [x] Timeout and failure categories are tested.
- [x] SIFMA monitoring alerts without changing production data.
- [x] README procedures describe actual behavior.

# Phase 2: maintainability, accessibility, chart quality, and release hardening

## 1. Remove dynamic `innerHTML` from provenance and metric changes

- [ ] Build provenance items with DOM APIs and `textContent`.
- [ ] Create blob-help controls structurally.
- [ ] Replace prior-reading indicator `innerHTML` with DOM nodes.
- [ ] Use `replaceChildren()` for deterministic rerendering.
- [ ] Preserve keyboard focus and accessible labels.

### Exit criteria

- [ ] Provenance values cannot inject markup.
- [ ] Help text containing quotes, ampersands, or angle brackets renders literally.
- [ ] Prior-reading indicators render without string-built HTML.

## 2. Improve directional accessibility

- [ ] Use explicit visible direction text.

```text
Increased 1.000 bp since Dec 3, 2026
Decreased 0.038 bp since Dec 3, 2026
Unchanged since Dec 3, 2026
Prior reading unavailable
```

- [ ] Keep arrows or diamonds decorative with `aria-hidden="true"`.
- [ ] Replace value-judgment green/red semantics with a neutral directional palette.
- [ ] Verify at least 4.5:1 contrast for normal-sized text.
- [ ] Add tests for increase, decrease, unchanged, and unavailable states.

## 3. Extract pure chart-interaction helpers

- [ ] Extract `nextObservationIndex(currentIndex, key, observationCount)`.
- [ ] Extract `nearestObservationIndex(rows, targetTimestamp)`.
- [ ] Extract `formatObservationAnnouncement(row)`.
- [ ] Extract `formatTooltipValues(row)`.
- [ ] Extract `calculateTickLabelStride(tickCount)`.
- [ ] Keep SVG rendering embedded; do not introduce runtime modules or a framework.

### Required tests

- [ ] Left boundary
- [ ] Right boundary
- [ ] Home
- [ ] End
- [ ] Unsupported key
- [ ] Empty data
- [ ] Missing SOFR
- [ ] Missing average
- [ ] Missing spread
- [ ] Nearest-date selection

## 4. Add adaptive eighth-point grid labels

- [ ] Keep the axis domain and tick positions aligned to 0.125 percentage point.
- [ ] Separate tick position, gridline emphasis, and label visibility.
- [ ] Use adaptive label strides.

| Tick count | Label stride | Label interval |
| ---------: | -----------: | -------------: |
|       1-16 |            1 |       0.125 pp |
|      17-32 |            2 |        0.25 pp |
|        33+ |            4 |         0.5 pp |

- [ ] Use lighter styling for minor gridlines.
- [ ] Consider suppressing alternate minor lines above 64 ticks.
- [ ] Add domain, stride, major/minor, and label-format tests.

## 5. Add accessible SVG title, description, and export metadata

- [ ] Update the on-screen SVG `<title>` and `<desc>` after successful data retrieval.
- [ ] Retain `aria-labelledby="chartTitle chartDesc"`.
- [ ] Review whether `role="application"` remains appropriate.
- [ ] Include a concise description in exported SVG.

### Description content

- [ ] Selected period
- [ ] Latest SOFR value and effective date
- [ ] Latest 30-day average and value date
- [ ] Latest common-date spread
- [ ] Retrieval time
- [ ] Official New York Fed source
- [ ] Dashboard version
- [ ] Commit and blob identifiers when available

Do not serialize the entire observation set into `<desc>`.

## 6. Publish immutable JSON assets

- [ ] Retain the mutable `data` release for stable consumption.
- [ ] Generate commit-qualified JSON, checksum, and manifest assets.
- [ ] Prefer a dedicated immutable release tag such as `calendar-<short-source-commit>`.
- [ ] Validate immutable artifacts before updating the stable channel.
- [ ] Print immutable and stable download URLs in workflow output.

### Suggested immutable assets

```text
sifma-us-holidays-<source-commit>.json
sifma-us-holidays-<source-commit>.json.sha256
sifma-us-holidays-<source-commit>.manifest.json
```

## 7. Improve stable-release replacement recovery

- [ ] Generate and validate all artifacts locally.
- [ ] Publish immutable assets first.
- [ ] Download and verify immutable assets.
- [ ] Replace stable-channel assets only after immutable verification succeeds.
- [ ] Download and verify the stable assets.
- [ ] Preserve immutable assets if stable replacement fails.
- [ ] Open or update a release-maintenance issue on failure.
- [ ] Leave the last verified stable release identifiable.

## Phase 2 maturity gate

- [ ] Externally derived values do not use `innerHTML`.
- [ ] Direction is understandable without color or symbols.
- [ ] Chart interaction is driven by unit-tested pure helpers.
- [ ] Eighth-point alignment remains readable across wide ranges.
- [ ] On-screen and exported SVGs contain useful accessible descriptions.
- [ ] Every JSON publication has verified immutable assets.
- [ ] Stable replacement failures leave a recoverable artifact.

# Phase 3: browser-level smoke testing

## 1. Add a minimal Playwright suite

- [ ] Keep the Node.js suite as the fast default.
- [ ] Add Chromium and Firefox smoke jobs.
- [ ] Preserve at least one test using the production `file://` operating model.
- [ ] Inject or intercept deterministic New York Fed response fixtures.

### Required scenarios

- [ ] Dashboard loads through `file://`.
- [ ] Fixture data renders current metrics and prior-reading changes.
- [ ] Overlapping requests preserve the newest selection.
- [ ] Timeout and retry messaging are displayed correctly.
- [ ] Left, Right, Home, End, and Escape work.
- [ ] ARIA live-region announcements update.
- [ ] Provenance and blob help are keyboard accessible.
- [ ] Print invokes `window.print()`.
- [ ] SVG export contains `<title>`, `<desc>`, and metadata.

### CI organization

```text
Fast checks:
  Prettier
  Node tests
  Embedded JavaScript syntax

Browser smoke:
  Chromium
  Firefox
```

## Phase 3 maturity gate

- [ ] Fast checks continue to run independently of browser downloads.
- [ ] Chromium and Firefox pass the smoke suite.
- [ ] Browser fixture behavior is deterministic.
- [ ] Failures produce traces or artifacts useful for diagnosis.

# Phase 4: FOMC monetary-policy context

## 1. Add a source-controlled FOMC dataset

- [ ] Add `fomc-events.js` as a classic script for `file://` compatibility.
- [ ] Define a versioned schema.
- [ ] Include only official Federal Reserve source URLs.
- [ ] Record the source review date.
- [ ] Model scheduled and unscheduled actions explicitly.

### Minimum event fields

```javascript
{
  decisionDate,
  effectiveDate,
  lowerBoundPercent,
  upperBoundPercent,
  changeBasisPoints,
  decisionType,
  statementUrl,
  implementationNoteUrl,
}
```

## 2. Add dataset validation and regression tests

- [ ] Validate schema version.
- [ ] Validate ISO dates.
- [ ] Validate decision/effective date ordering.
- [ ] Validate finite lower and upper bounds.
- [ ] Require lower bound <= upper bound.
- [ ] Validate change against the preceding target range when applicable.
- [ ] Validate official Federal Reserve URLs.
- [ ] Validate sort order and duplicates.
- [ ] Add fixtures for increase, decrease, unchanged, and unscheduled decisions.

## 3. Add official sources and maintenance procedures

- [ ] Document the Federal Reserve FOMC calendar.
- [ ] Document statement and implementation-note sources.
- [ ] Document decision date versus effective date.
- [ ] Assign dataset ownership.
- [ ] Define review cadence.
- [ ] Define the procedure for unscheduled actions.
- [ ] Commit this documentation with the dataset, not after annotations.

## 4. Add optional chart annotations

- [ ] Default annotations to hidden.
- [ ] Add a `Show FOMC decisions` control.
- [ ] Position markers by implementation effective date.
- [ ] Show target range and basis-point change.
- [ ] Link to official statement and implementation note.
- [ ] Ensure keyboard access and readable long-range density.

## 5. Extend Playwright tests

- [ ] Verify default hidden state.
- [ ] Verify toggle behavior.
- [ ] Verify marker count and fixture placement.
- [ ] Verify tooltip or detail content.
- [ ] Verify official-source links.
- [ ] Verify keyboard access.
- [ ] Verify long-range annotation density.

## Phase 4 maturity gate

- [ ] FOMC data is source-controlled, validated, and documented.
- [ ] Annotations are optional, accessible, and source-linked.
- [ ] Browser tests cover the complete annotation workflow.
- [ ] Maintenance obligations have an explicit owner and cadence.

# Phase 5: consolidation and optional maturity work

## 1. Reconcile documentation

- [ ] Reconcile README, roadmap, and maintenance procedures.
- [ ] Separate implemented, planned, deferred, and operational obligations.
- [ ] Remove completed work from active checklists.
- [ ] Update architecture, validation, and release diagrams or examples.
- [ ] Confirm all commands match current repository behavior.

## 2. Review CI duration and organization

- [ ] Measure median fast-job duration.
- [ ] Measure Chromium and Firefox durations.
- [ ] Review cache effectiveness and failure rate.
- [ ] Keep fast checks under approximately 2 minutes where practical.
- [ ] Keep each browser job under approximately 5 minutes where practical.
- [ ] Decide whether any full-browser checks should run on a schedule instead of every pull request.

## 3. Review action updates and dependency automation

- [ ] Review action major-version tags and update cadence.
- [ ] Consider Dependabot for GitHub Actions.
- [ ] Review `npx` package sourcing and npm availability risk.
- [ ] Review workflow permissions and release-token scope.
- [-] Pin GitHub Actions to commit SHAs unless risk, policy, or organizational requirements change.

## 4. Consider an accessible tabular data view

- [ ] Evaluate a collapsible table for the selected range.
- [ ] Use semantic table markup, caption, headings, and scopes.
- [ ] Include date, daily SOFR, 30-day average, and difference.
- [ ] Evaluate performance for five-year ranges.
- [ ] Confirm copy/paste and screen-reader usability.

## 5. Consider URL-fragment date persistence

- [ ] Evaluate `#start=YYYY-MM-DD&end=YYYY-MM-DD`.
- [ ] Validate dates and require start <= end.
- [ ] Ignore malformed fragments safely.
- [ ] Update the fragment only after valid user action.
- [ ] Preserve the zero-server, no-cookie, and no-local-storage model.

# Coding-session procedure

Use this sequence when beginning a future implementation session:

1. Restore or clone the latest Git bundle or authoritative `main` branch.
2. Verify a clean working tree.
3. Run formatting checks and the fast Node.js suite.
4. Identify the first unchecked roadmap item whose dependencies are complete.
5. Implement one focused behavior or refactor per commit.
6. Add regression tests in the same functional commit unless a formatting-only cleanup is required.
7. Keep formatting-only changes separate from functional changes.
8. Wrap commit subjects and body lines according to `STYLE.md`.
9. Reapply generated patches to a clean worktree before delivery.
10. Update this roadmap when status, ordering, or acceptance criteria change.

## Standard local validation

```bash
npx --yes prettier@3.7.4 --check \
  sofr-dashboard.html \
  sifma-us-holidays.js \
  scripts/*.mjs \
  tests/*.mjs \
  .github/workflows/*.yml

node --test tests/*.test.mjs
git diff --check
```

Add Playwright validation after Phase 3 is implemented.
