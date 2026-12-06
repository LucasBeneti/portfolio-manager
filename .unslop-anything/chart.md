# Project chart — cerrado-diagrama (Portfolio Manager)

- **What it is:** a personal investment portfolio organizer: the user registers
  assets, follows a simple "% per category" allocation rule, and asks the app
  what to buy next with new money.
- **Platforms:** web (PWA, desktop + phone browsers). No native shells.
- **Stack:** Vite, React 19, Tailwind v4, shadcn/ui, next-themes, recharts,
  TanStack router/table/query, i18next (en-US base, pt-BR).
- **Top tasks:** register assets with a 0–10 grade; set % goals per category;
  compare portfolio vs goals; simulate a new contribution and read the
  suggestion table.
- **Brand:** the warm "cerrado" neutral ramp (warm off-white / dark brown) is
  the product's own ramp and stays. Ochre (`oklch ~0.5 0.1 75`) is the accent.
  No logo; wordmark "Portfolio Manager".
- **Style:** monochrome (2026-12-05). The style keeps the project's ramp; the
  ochre is the one accent with a job; status colors (goal above/below,
  destructive) are the only other color, always paired with words. Category
  badge hue = the chart series hue (option B chosen by the user): the badge is
  a tonal chip derived from the same `--chart-*` var as the donut slice.
- **Signature:** pressed-button style — solid fill with a hard 3px offset
  shadow and an active press-down translate (`ui/button.tsx`). Kept.
- **Accepted (waivers), dated:**
  - 2026-12-05 — monochrome palette tell (section 6, "one accent carries no
    other meaning"): accepted as part of `style monochrome`; the chart series
    colors are the content's own, and status colors carry meaning.
  - 2026-12-05 — category badge color on every row (option B, user choice):
    the badge is the row→chart-series link, hue taken from the chart var;
    contrast measured 10.3–11.0:1 light. Re-check if the ramp changes.
  - 2026-12-05 — 4px radius everywhere (style suggests 6–8px): kept; the
    smaller radius is the product's existing choice and nests correctly.
- **Off limits:** business logic, the suggestion algorithm, navigation
  structure, the storage schema (`portifolio-manager:*` keys).
- **Visits:** on.
