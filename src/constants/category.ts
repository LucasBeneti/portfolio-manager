/**
 * Category chrome (option B, monochrome treatment): the badge hue is the
 * chart series color — the badge tint points at the same `--chart-*` var the
 * donut uses, so a row and its slice agree. The tonal background/text/border
 * math lives in the `.category-badge` rule in index.css; only the hue is set
 * per category here. No hardcoded Tailwind palette colors.
 */
export const CATEGORY_BADGE_COLOR = {
  'fixed-income-br': {
    chartColor: 'var(--chart-fixed-income-br)',
  },
  'fixed-income-us': {
    chartColor: 'var(--chart-fixed-income-us)',
  },
  'stocks-br': {
    chartColor: 'var(--chart-stocks-br)',
  },
  'stocks-us': {
    chartColor: 'var(--chart-stocks-us)',
  },
  fii: {
    chartColor: 'var(--chart-fii)',
  },
  crypto: {
    chartColor: 'var(--chart-crypto)',
  },
};
