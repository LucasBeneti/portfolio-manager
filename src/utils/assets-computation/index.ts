import type { Asset, Category } from '@/interfaces';

type ComputedCategoryData = {
  totalAmount: number;
};
type ComputedUserAssets = Record<Category, ComputedCategoryData>;

export function getAssetTotalValue(asset: Asset): number {
  const isFixedIncome =
    asset.category === 'fixed-income-br' ||
    asset.category === 'fixed-income-us';

  return isFixedIncome
    ? asset.currentValue
    : asset.currentValue * asset.quantity;
}

export function computedUserAssets(assets?: Asset[]): ComputedUserAssets {
  if (!assets) {
    return {
      'fixed-income-br': {
        totalAmount: 0,
      },
      'fixed-income-us': {
        totalAmount: 0,
      },
      'stocks-br': {
        totalAmount: 0,
      },
      'stocks-us': {
        totalAmount: 0,
      },
      fii: {
        totalAmount: 0,
      },
      crypto: {
        totalAmount: 0,
      },
    };
  }
  const categorygroup = Object.groupBy(assets, (entries) => {
    return entries.category;
  });

  const amountByCategory = Object.entries(categorygroup).reduce((acc, curr) => {
    const [category, assets] = curr;

    const totalInvestmentInCategory = assets.reduce(
      (acc, curr) => acc + getAssetTotalValue(curr),
      0
    );

    return {
      ...acc,
      [category]: { totalAmount: totalInvestmentInCategory },
    };
  }, {} as ComputedUserAssets);

  return amountByCategory;
}

type ConvertedComputedAssets = Array<{
  investment: Category;
  amountInvested: number;
  fill: string;
}>;

export function convertComputedAssetsToChart(
  compAssets: ComputedUserAssets
): ConvertedComputedAssets {
  return Object.entries(compAssets).map((investments) => {
    const [category, { totalAmount }] = investments;
    return {
      investment: category as Category,
      amountInvested: totalAmount,
      fill: `var(--chart-${category}, var(--chart-1))`,
    };
  });
}
