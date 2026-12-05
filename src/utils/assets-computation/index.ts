import type { Asset, Category } from '@/interfaces';

/**
 * Single home for portfolio aggregation selectors. Every grouping/totals
 * computation in the app goes through here (previously duplicated in
 * `utils/suggestions`).
 */

export const CATEGORY_KEYS: Category[] = [
  'fixed-income-br',
  'fixed-income-us',
  'stocks-br',
  'stocks-us',
  'fii',
  'crypto',
];

export type ComputedCategoryData = {
  totalAmount: number;
};

export type ComputedUserAssets = Record<Category, ComputedCategoryData>;

export function getAssetTotalValue(asset: Asset): number {
  const isFixedIncome =
    asset.category === 'fixed-income-br' ||
    asset.category === 'fixed-income-us';

  return isFixedIncome
    ? asset.currentValue
    : asset.currentValue * asset.quantity;
}

/**
 * Total invested per category. The record is always zero-filled for every
 * known category so the contract is consistent whether or not the user has
 * assets; unknown runtime categories (e.g. from an imported file) are
 * preserved as extra entries, matching the previous behavior.
 */
export function computedUserAssets(assets?: Asset[]): ComputedUserAssets {
  const totals: Record<string, number> = {};
  for (const category of CATEGORY_KEYS) {
    totals[category] = 0;
  }

  if (assets) {
    for (const asset of assets) {
      totals[asset.category] =
        (totals[asset.category] ?? 0) + getAssetTotalValue(asset);
    }
  }

  const result = {} as ComputedUserAssets;
  for (const [category, totalAmount] of Object.entries(totals)) {
    result[category as Category] = { totalAmount };
  }
  return result;
}

type ConvertedComputedAssets = Array<{
  investment: Category;
  amountInvested: number;
  fill: string;
}>;

/**
 * Chart-ready data: only categories that actually hold value, so zero-filled
 * categories don't render as empty slices/footer rows.
 */
export function convertComputedAssetsToChart(
  compAssets: ComputedUserAssets
): ConvertedComputedAssets {
  return Object.entries(compAssets)
    .filter(([, { totalAmount }]) => totalAmount > 0)
    .map(([category, { totalAmount }]) => ({
      investment: category as Category,
      amountInvested: totalAmount,
      fill: `var(--chart-${category}, var(--chart-1))`,
    }));
}
