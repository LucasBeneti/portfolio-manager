import type { Asset, Category, Suggestion, UserObjectives } from '@/interfaces';
import {
  computedUserAssets,
  getAssetTotalValue,
} from '@/utils/assets-computation';

export function getCurrentAssetsState(assets?: Array<Asset>) {
  const totalsByCategory = computedUserAssets(assets);

  const sumsByAsset: Record<string, number> = {};
  let totalLedgerValue = 0;
  for (const [category, { totalAmount }] of Object.entries(totalsByCategory)) {
    sumsByAsset[category] = totalAmount;
    totalLedgerValue += totalAmount;
  }

  return { sumsByAsset, totalLedgerValue };
}

export function getSuggestions(
  newInvestment: number,
  assets: Array<Asset>,
  objectives: UserObjectives
) {
  const currentLedgerState = getCurrentAssetsState(assets);

  const newTotalValue =
    newInvestment + (currentLedgerState?.totalLedgerValue || 0);

  // Categories that are under their target allocation.
  const deficits: Array<{ category: Category; value: number }> = [];

  for (const key in objectives) {
    const category = key as Category;
    const percentObjective = objectives[category] / 100;
    const targetValue = newTotalValue * percentObjective;
    const deficit = targetValue - (currentLedgerState.sumsByAsset[category] ?? 0);

    if (deficit > 0) {
      deficits.push({ category, value: deficit });
    }
  }

  // Biggest deficits first.
  deficits.sort((a, b) => b.value - a.value);

  let remainingInvestment = newInvestment;
  // Seeded so iteration (and therefore suggestion order) stays stable.
  const allocationByCategory: Record<Category, number> = {
    'fixed-income-br': 0,
    'fixed-income-us': 0,
    'stocks-br': 0,
    'stocks-us': 0,
    fii: 0,
    crypto: 0,
  };

  // Only categories that actually hold assets receive part of the contribution.
  for (const item of deficits) {
    if (remainingInvestment <= 0) break;
    const categoryValue = Math.min(item.value, remainingInvestment);
    const hasAssetsForCurrentCategory = assets.some(
      (asset) => asset.category === item.category
    );
    if (hasAssetsForCurrentCategory) {
      allocationByCategory[item.category] = categoryValue;
      remainingInvestment -= categoryValue;
    }
  }

  // Split each category's allocation across its assets, weighted by grade.
  const finalSuggestions: Suggestion[] = [];
  for (const cat in allocationByCategory) {
    const category = cat as Category;
    const allocatedValue = allocationByCategory[category];
    const categoryAssets = assets.filter(
      (a) => a.category === category && a.grade > 0
    );

    const gradeSum = categoryAssets.reduce((sum, a) => sum + a.grade, 0);
    if (gradeSum <= 0) continue;

    for (const asset of categoryAssets) {
      const buyAmountForm = checkCategoryUnitSituation(asset.category);
      const weight = asset.grade / gradeSum;
      const suggestedAmount = allocatedValue * weight;
      finalSuggestions.push({
        assetId: asset.id,
        assetName: asset.name,
        assetCategory: asset.category,
        suggestedAmount: getSuggestedAmount(
          buyAmountForm,
          suggestedAmount,
          asset
        ),
      });
    }
  }

  return finalSuggestions.filter(
    (s) => s.suggestedAmount.amountToInvest > 0
  );
}

function checkCategoryUnitSituation(category: Category) {
  switch (category) {
    case 'crypto':
      return 'fraction';
    case 'fii':
    case 'stocks-br':
      return 'unit';
    case 'stocks-us':
      return 'fraction';
    case 'fixed-income-br':
    case 'fixed-income-us':
      return 'none';
    default:
      return 'none';
  }
}

function getSuggestedAmount(
  type: string,
  suggestedAmountForAsset: number,
  asset: Asset
): { quantity: number; amountToInvest: number } {
  const assetCurrentValue = asset.currentValue;

  // A zero-priced asset cannot be quantified — it is skipped.
  if (assetCurrentValue <= 0) {
    return { quantity: 0, amountToInvest: 0 };
  }

  if (type === 'fraction') {
    const quantity = parseFloat(
      (suggestedAmountForAsset / assetCurrentValue).toFixed(2)
    );
    const amountBasedOnQuantity = quantity * assetCurrentValue;
    return {
      quantity,
      amountToInvest: amountBasedOnQuantity,
    };
  }

  if (type === 'unit') {
    const quantity = parseFloat(
      Math.floor(suggestedAmountForAsset / assetCurrentValue).toFixed(2)
    );
    const amountBasedOnQuantity = quantity * assetCurrentValue;
    return {
      quantity,
      amountToInvest: amountBasedOnQuantity,
    };
  }
  return { quantity: 1, amountToInvest: suggestedAmountForAsset };
}

export function mergeAssetsAndSuggestions(
  assets: Array<Asset>,
  suggestions: Array<Suggestion>
) {
  const finalMergedData = [];
  for (const suggestion of suggestions) {
    const currAsset = assets.find((a) => a.id === suggestion.assetId);
    if (currAsset) {
      const dataPoint = {
        category: currAsset.category,
        ticker: currAsset.name,
        currentAmount: getAssetTotalValue(currAsset),
        currentPrice: currAsset.currentValue,
        grade: currAsset.grade,
        suggestedInvestimentAmount: suggestion.suggestedAmount.amountToInvest,
        suggestedUnitsAmount: suggestion.suggestedAmount.quantity,
      };

      finalMergedData.push(dataPoint);
    }
  }
  return finalMergedData;
}
