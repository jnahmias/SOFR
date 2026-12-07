# Source Style Policy

## Purpose

This policy defines the source-formatting and organization rules for the SOFR Dashboard repository. Its goals are to:

- Keep `sofr-dashboard.html` readable despite containing HTML, CSS, and JavaScript.
- Produce focused, reviewable Git diffs.
- Make formatting deterministic and repeatable.
- Preserve the dashboard's dependency-free runtime and `file://` execution model.
- Separate formatting-only changes from refactoring and functional changes.

This policy applies to all maintained HTML, CSS, JavaScript, JSON, YAML, and Markdown files unless a generated artifact or external format requires otherwise.

## Required conventions

| Concern | Rule |
|---|---|
| Indentation | 2 spaces |
| Tabs | Prohibited |
| Preferred line width | 100 characters |
| Maximum line width | 120 characters, except unavoidable URLs or source data |
| Line endings | LF |
| JavaScript strings | Double quotes |
| JavaScript semicolons | Required |
| JavaScript trailing commas | Required in multiline structures where valid |
| Control-flow braces | Required for every block |
| CSS declarations | One declaration per line |
| HTML block elements | One element per line |
| Long HTML attributes | One attribute per line |
| Formatting target | Prettier-compatible |
| Runtime dependencies | None |

## HTML

### Structure and indentation

Use 2-space indentation and place block-level elements on separate lines.

```html
<section class="metrics" aria-label="Current metrics">
  <article class="card metric">
    <div class="metric-label">Latest SOFR</div>
    <div id="sofrValue" class="metric-value">—</div>
    <div id="sofrDetail" class="metric-detail">
      Waiting for data
    </div>
  </article>
</section>
```

Do not compress nested elements onto one line.

```html
<!-- Avoid -->
<div class="field"><label for="startDate">Start date</label><input id="startDate" type="date"></div>
```

### Attribute wrapping

Keep short elements on one line when they fit within the preferred width. For longer elements, place one attribute per line.

```html
<svg
  id="chart"
  class="chart"
  tabindex="0"
  role="application"
  aria-label="Interactive SOFR time-series chart"
>
```

Use the following attribute order where applicable:

1. `id`
2. `class`
3. `name`
4. `type`
5. `value`
6. `href` or `src`
7. `data-*`
8. `role`
9. `aria-*`
10. Remaining behavioral attributes

### Whitespace sensitivity and protected fragments

Set Prettier's `htmlWhitespaceSensitivity` option to `ignore`. This produces conventional HTML
wrapping and prevents Prettier's whitespace-preservation logic from splitting closing tag tokens.

Because browsers still treat whitespace around inline elements as significant, use
`<!-- prettier-ignore -->` immediately before a fragment when formatting could change visible
spacing, punctuation, or inline layout. Protect only the smallest practical fragment.

Prefer restructuring markup so whitespace is explicit before adding an ignore comment. For
example, place an information glyph in its own child element and keep punctuation inside the link
or text node it belongs to.

A `prettier-ignore` comment applies to the next complete HTML node; it cannot end at an individual
word inside that node. Protect only the smallest complete node that requires stable whitespace.
The dashboard currently requires no protected HTML fragments.

Keep any future protected fragment manually readable and within the normal width limit when
practical. Do not use `prettier-ignore` to preserve compressed markup or avoid ordinary formatting.

### Void elements

Permit either HTML or XHTML-style void-element syntax. Examples such as `<input>`, `<input />`,
`<br>`, and `<br />` are acceptable. Follow Prettier's output; do not add a post-formatting
normalization step solely to add or remove a slash.

### Semantic elements

Prefer semantic elements when they improve structure or accessibility:

- `<header>` for page heading and context
- `<article>` for metric tiles
- `<figure>` and `<figcaption>` for chart content
- `<details>` and `<summary>` for expandable diagnostics or provenance
- `<footer>` for definitions, sources, and disclaimers
- `role="status"` for non-interruptive updates
- `role="alert"` for failures requiring attention

Do not replace understandable markup solely to increase semantic variety.

### Comments

Use HTML comments only to identify major document sections.

```html
<!-- Dashboard metrics -->
<!-- Chart and controls -->
<!-- Data quality and provenance -->
```

Do not add comments that merely repeat an element's name or visible text.

## CSS

### Formatting

Use one selector group and one declaration per line.

```css
.metric-label {
  color: var(--color-muted);
  font-size: 0.72rem;
  font-weight: 750;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
```

Do not compress selectors or declarations.

```css
/* Avoid */
.metric{padding:18px}.metric .label{font-size:.72rem;color:var(--muted)}
```

### Stylesheet organization

Organize embedded dashboard CSS in this order:

1. Design tokens
2. Reset and base elements
3. Page layout
4. Header
5. Controls
6. Metrics
7. Chart and tooltip
8. Data quality and provenance
9. Warnings and error states
10. Accessibility helpers
11. Responsive rules
12. Print rules

Use section comments for these major groups.

### Naming

Use descriptive kebab-case class names.

```text
chart-card
chart-toolbar
chart-tooltip
metric-label
metric-value
provenance-grid
quality-warning
```

Use `is-` and `has-` prefixes for state classes where practical.

```text
is-active
is-current
is-pending
is-stale
is-hidden
has-warning
```

Retain existing class names during a formatting-only change. Renaming selectors is a separate refactor.

### Design tokens

Use CSS custom properties for repeated colors, borders, radii, shadows, and meaningful design concepts.

```css
:root {
  --color-text: #0f172a;
  --color-muted: #64748b;
  --color-surface: #ffffff;
  --color-border: #e2e8f0;
  --color-sofr: #0f5ca8;
  --color-average: #d97706;
}
```

Do not create tokens for one-time values that have no shared design meaning.

### Property order

Use this logical property order within a rule:

1. Positioning and stacking
2. Display, flex, and grid
3. Dimensions and box model
4. Typography
5. Color and background
6. Border and radius
7. Shadow
8. Interaction
9. Animation and transition

### Numeric conventions

Use leading zeros and consistent modern color syntax.

```css
opacity: 0.6;
font-size: 0.82rem;
background: rgb(255 255 255 / 62%);
```

Place responsive and print media queries at the end of the stylesheet.

## JavaScript

### Statements and blocks

Use one statement per line, semicolons, and braces for all control flow.

```javascript
if (!response.ok) {
  throw createHttpError(response);
}

state.data = normalizedData;
state.retrievedAt = new Date();
renderMetrics();
renderChart();
```

Do not compress multiple statements or control-flow bodies onto one line.

### Strings and multiline structures

Use double quotes for ordinary strings and template literals only when interpolation is required. Use trailing commas in multiline arrays, objects, calls, and parameter lists where valid.

```javascript
const freshnessClasses = {
  current: "is-current",
  pending: "is-pending",
  stale: "is-stale",
};
```

### Naming

Use explicit names that communicate business meaning.

```javascript
const normalizedRows = parseMarketData(responseData, startDate, endDate);
const latestSofrObservation = sofrRows.at(-1);
```

Avoid single-letter names except for tightly scoped mathematical coordinates. Prefer `xScale` and `yScale` over `x` and `y` when reasonable.

### Functions

Prefer named function declarations for application behavior and short arrow functions for concise callbacks.

```javascript
function renderProvenance(startDate, endDate) {
  // ...
}

const commonRows = rows.filter(
  row => Number.isFinite(row.sofr) && Number.isFinite(row.average30day),
);
```

Extract callbacks that exceed approximately five lines into named functions.

### Script organization

Order the embedded application script as follows:

1. Configuration and constants
2. Application state
3. DOM and SVG helpers
4. Date and formatting helpers
5. Holiday-calendar validation
6. API URL construction and retrieval
7. Data normalization and validation
8. Freshness calculations
9. Metric rendering
10. Provenance rendering
11. Chart rendering
12. Chart interaction and accessibility
13. Export and printing
14. Event registration
15. Application initialization

Use section comments to identify these groups.

### Documentation comments

Comment non-obvious business rules, date semantics, browser security constraints, deliberate fallbacks, SVG geometry, and release-substitution behavior.

```javascript
// Daily SOFR is labeled by effective date and normally published on
// the following SIFMA business day. Early closes do not suppress a
// publication date.
function nextPublicationDay(effectiveDate) {
  // ...
}
```

Do not add comments that simply narrate individual statements.

Use JSDoc when a function's input or return structure is not apparent.

```javascript
/**
 * Normalizes the New York Fed refRates response by effective date.
 *
 * @param {object} responseData
 * @param {string} startDate ISO YYYY-MM-DD
 * @param {string} endDate ISO YYYY-MM-DD
 * @returns {{ data: Array<object>, stats: object }}
 */
function parseMarketData(responseData, startDate, endDate) {
  // ...
}
```

## JSON, YAML, and Markdown

- Use 2-space indentation in JSON and YAML.
- Keep JSON deterministic, with stable key and array ordering when generated.
- End text files with one newline.
- Use descriptive YAML step and job names.
- Grant GitHub Actions the minimum required permissions.
- Wrap Markdown prose near 100 characters when practical, but do not wrap tables, code, or URLs in ways that reduce readability.
- Use fenced code blocks with a language identifier.

## Formatting workflow

The repository's `.prettierrc.json` is the authoritative mechanical formatting configuration. `.prettierignore` excludes generated, binary, and release artifacts.

Prettier is a development tool only. The dashboard has no runtime dependency on Prettier, Node.js, npm, or an HTTP server.

Format supported source files with a pinned Prettier 3 release. If Prettier is available through `npx`:

```bash
npx prettier@3.7.4 --write .
```

Check formatting without modifying files:

```bash
npx prettier@3.7.4 --check .
```

Contributors may use an editor integration configured to respect the repository settings.

## Git and review policy

### Commit messages

Commit messages follow the same width parameters as source code:

- Wrap the subject at 100 characters or fewer; prefer approximately 50-72 characters when a
  concise subject is possible.
- Wrap every body line at 100 characters or fewer. Use the 120-character exceptional maximum only
  for an indivisible identifier, path, command, or URL.
- Separate the subject from the body with one blank line.
- Use imperative mood for the subject.
- Keep `Purpose:` and `Expected result:` paragraphs wrapped to the same limit.

### Formatting-only commits

A whole-file formatting change must be isolated from functional work. A formatting-only commit must not include:

- Function or variable renames
- Selector or element ID changes
- Control relocation
- Business-rule changes
- Validation changes
- New functionality
- Removed functionality
- Behavioral refactoring

Recommended commit message:

```text
Reformat standalone dashboard source

Purpose: Apply consistent HTML, CSS, and JavaScript formatting to
improve readability and make subsequent diffs reviewable.

Expected result: Source uses two-space indentation, expanded CSS and
JavaScript statements, stable line wrapping, and consistent section
ordering without changing dashboard behavior.
```

### Subsequent work

After the initial formatting commit, functional changes must preserve formatting. Avoid mixing broad reformatting with a focused feature or defect fix.

If a rebase causes extensive format churn, reapply the formatter first and then reconstruct the functional change so reviewers can evaluate behavior separately.

## Validation

For a formatting-only dashboard commit, run at minimum:

```bash
npx prettier@3.7.4 --check .
node --test tests/*.test.mjs
git diff --check HEAD^ HEAD
```

Also verify:

1. Embedded JavaScript parses.
2. The calendar script still loads before the application script.
3. HTML element IDs are unchanged.
4. CSS selector inventory is unchanged.
5. Existing event listeners remain present.
6. The New York Fed API URL is unchanged.
7. The SIFMA calendar path is unchanged.
8. CSV and SVG export behavior is unchanged.
9. `file://` operation still works in Edge and Firefox.
10. Git archive revision substitution still works if present.

The formatter establishes presentation. Tests and review establish behavioral equivalence.
