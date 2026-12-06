# Visit — home + portfolio (style monochrome, diagnosis)

Scope: Home page; Portfolio page with the Assets / Goals / New contribution tabs.
Top tasks: (1) register assets and set the % rule per category; (2) see where the
portfolio stands against those % rules and what to buy next.
Reviewed from the running app at 1280, 768, ~500 (clamped), 375-emulated, light and
dark, with the DOM probe and detector (111 files, 0 findings). 200% zoom not checked.
Performance not profiled.

Verdict: the allocation answer a phone user came for sits under seven asset cards,
a ticker is truncated past recovery, and one badge color pair drops under the
contrast line — the ochre bones are good, the content order isn't.

Score: 20/24 Outpatient — Task path 3 · Truth 4 · Native fit 4 · States 3 · Access 3 · Specificity 3

## Critical

- `tables/new-investment/columns.tsx:20-24` — ticker/name truncated with ellipsis
  (`max-w-24 … text-ellipsis`) and no title/tooltip/expand: "TESOURO IP…" cannot be
  read in full anywhere. High-on-sight. -> show the full name (wrap or widen) or
  add a title.
- `category-badge/category-badge.tsx` + `contants/category.ts` — the
  `amber-700 bg / amber-100 text` badge pair computes ≈3.9–4.6:1 on the light
  page; badge text is small (12–14px) and semibold → needs 4.5:1. Borderline fail
  for "Fixed income (Brazil)". -> darken the text or lighten the bg for that pair,
  or use a neutral badge (see direction).

## Noticeable

- `main-tabs/content/assets/assets-content.tsx:24-28` — on phones the allocation
  chart (the answer to "am I inside my % rules?") renders *after* every asset
  card: seven cards of scrolling before the 5-asset portfolio shows its
  allocation. -> on small screens render the chart (or a compact allocation list)
  above the list.
- `tables/new-investment/columns.tsx:59-80` — grade shown as a tinted pill
  (green ≥8, yellow ≥6, red below): grade is a *weight* for the suggestion
  algorithm, not a pass/fail status — the color carries no actionable meaning
  and green reads as "good" to a first-time user. -> neutral tabular number;
  explain the scale once (a hint under the column or in the empty-state).
- All money inputs (`new-investment/form.tsx`, `usd-quote-form`) use 14px text:
  iOS zooms the viewport on focus below 16px. PWA used on phones. -> 16px input
  text on touch.

## Minor

- `main-tabs.tsx:20` — headings use `font-black` (assets, goals, contribution):
  two weights (regular + semibold) is the house style suggestion; black weight
  on every section title is loud for a daily tool.
- Numbers everywhere (table, chart footer, suggestion table) are proportional
  figures — values shift width as they change. -> `tabular-nums` on numeric
  columns and the chart center.
- `new-investment/content.tsx:11` — heading ends with a period ("Suggestions for
  a new contribution."). Titles don't take periods.
- Grade has no in-app explanation (only the About FAQ) — first-time users see
  "Grade 8" with no meaning.

## Ask first

- Badge palette: six saturated category pills on every row. Options: (a) neutral
  hairline tag + small colored dot matching the chart series (color kept as the
  row→chart link), or (b) keep colored pills but re-point them at the chart CSS
  vars so badge and chart agree, and fix the amber pair. Chart series colors are
  "the content's own" and survive monochrome either way.
- Mobile order change (chart above the list) — layout change, needs the OK.

## Waived

- (pending) monochrome palette waiver: one accent + status colors, to be recorded
  in the chart on acceptance.

## Worth keeping

- The warm cerrado neutral ramp — it is the project's own ramp; monochrome keeps
  the project's ramp and this one is the brand.
- The pressed-button signature: hard 3px offset shadow + active translate-y
  (`button.tsx:13-19`) — distinctive, tactile, not a stock shadcn default.
- Goal statuses already pair color with words ("Below the 40% goal").
- Hairline table + small 4px radius — already monochrome-shaped.
- System font stack (no web font), focus rings via `outline-ring/50`, reduced
  motion block, real `<table>` semantics, labels not placeholders.

## Not checked

- 200% zoom reflow; performance (not profiled; main bundle ~630 kB incl. recharts
  — chunk-size warning in every build); screen reader walkthrough; 375 exact
  verified via emulation only for overflow (screenshots at ~500px clamp).

---

# Treatment (2026-12-05, `style monochrome` — option B)

What changed, by surface:

- **Tokens (`index.css`)** — `tabular-nums` on `body` (every number stops
  shifting width); 16px form text on `pointer: coarse` (iOS no longer zooms on
  focus); new `.category-badge` tonal rule (background/border/text derived from
  the badge's chart-series hue via `color-mix`, theme-aware).
- **Badges (option B)** — `constants/category.ts` now maps each category to its
  `--chart-*` var; `category-badge` renders a tonal chip (no hardcoded Tailwind
  palette colors). Badge colors now agree with the donut; measured contrast
  10.25-10.99:1 light (was ~3.9-4.6 borderline on the amber pair).
- **Suggestion table** — grade pill (green/yellow/red tint) removed for a plain
  right-aligned tabular number; "Ticker" column relabeled "Name" (the value was
  always the asset name), full text wraps instead of truncating; scaffold
  "1 of 1 row(s)" line deleted; footer label corrected "Total invested:" ->
  "Total suggested:" / "Total sugerido:" (it sums suggested amounts, not the
  portfolio).
- **Donut** — `--chart-stocks-us` lightened (L 0.52 -> 0.68): the two blues no
  longer read as the same slice (fresh-look finding).
- **Type** — all font-black/font-extrabold headings -> font-semibold
  (two-weight scale); heading period removed (en + pt).
- Mobile order and radius: unchanged (not approved / kept at 4px, recorded).

After-score: 22/24 Discharged - Task path 3 - Truth 4 - Native fit 4 - States 3
- Access 4 - Specificity 4.

Self-check:
1. Cover the logo: tickers, Tesouro IPCA+, R$, % goals, grade - unmistakably
   this product.
2. Neighbor test: a competitor would not produce the pressed-button shadow +
   warm-ramp + grade-weight combination; nothing generic added.
3. Containers: fewer - grade pill removed, scaffold line removed, badge is a
   tint not a block.
4. Colors: non-gray pixels are the accent (buttons/sliders), chart series
   (content), or status (goal arrows + words, destructive).
5. Dots: legend dots are the chart series with text labels; no decorative dots.
6. Task: Add asset / Calculate unchanged in place; the allocation answer still
   sits under the asset list on phones (mobile-order change not approved -
   Ask first stands).
7. Detector on src: 0 findings (before and after).
8. Fresh look (sub-agent): confirmed product-specific; its four actionable
   findings (footer label truth, Ticker->Name, scaffold line, two blues) all
   fixed in the batch; the mislabeled-screenshot note was reviewer-side.
9. Not checked: 200% zoom, performance/profile, screen reader, true 375px
   window (emulated).
