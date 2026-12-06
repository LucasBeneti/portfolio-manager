import * as React from 'react';
import type { InvestmentData } from '@/interfaces';
import { UserInformationContext } from './UserInformationContext';
import {
  getSuggestions,
  mergeAssetsAndSuggestions,
} from '@/utils/suggestions/algorithm';
import { useGetAssetsQuotes } from '@/queries/useGetAssetsQuotes';
import { useUsdBrlQuote, type UsdBrlQuoteInfo } from '@/queries/useUsdBrlQuote';
import { usePortfolioState } from '@/features/portfolio/state/portfolio-store';
import {
  STORAGE_KEYS,
  migrateLegacyKeys,
  readJson,
  readJsonArray,
  writeJson,
} from '@/lib/storage';

function readStoredInvestmentSuggestions(): Array<InvestmentData> {
  const stored = readJsonArray<InvestmentData>(
    STORAGE_KEYS.investmentSuggestion,
  );

  // Legacy-field shim: rows persisted before the
  // suggestedInvestimentAmount → suggestedInvestmentAmount rename still
  // carry the old key. Safe to remove after a few release cycles.
  return (stored ?? []).map((row) => {
    const legacy = row as InvestmentData & {
      suggestedInvestimentAmount?: number;
    };
    if (
      legacy.suggestedInvestmentAmount === undefined &&
      legacy.suggestedInvestimentAmount !== undefined
    ) {
      return {
        ...legacy,
        suggestedInvestmentAmount: legacy.suggestedInvestimentAmount,
      };
    }
    return row;
  });
}

function readStoredUsdBrlQuote(): UsdBrlQuoteInfo | undefined {
  const stored = readJson<UsdBrlQuoteInfo | number | string>(
    STORAGE_KEYS.usdBrlQuote,
  );
  if (stored === undefined) {
    return undefined;
  }
  // Legacy shim: entries saved before the auto-fetch stored a bare number
  // (always a manual save from the old form).
  if (typeof stored === 'number' || typeof stored === 'string') {
    const value = Number(stored);
    return Number.isFinite(value) && value > 0
      ? { value, source: 'manual' }
      : undefined;
  }
  if (
    typeof stored === 'object' &&
    Number.isFinite(stored.value) &&
    stored.value > 0
  ) {
    return stored;
  }
  return undefined;
}

export function UserInformationProvider(props: React.PropsWithChildren) {
  const {
    assets: storedAssets,
    objectives,
    addAsset,
    editAsset,
    removeAsset,
    setObjectives,
    reload: reloadPortfolio,
  } = usePortfolioState();

  const [investmentSuggestion, setInvestmentSuggestions] = React.useState<
    Array<InvestmentData>
  >(readStoredInvestmentSuggestions);
  const [storedQuote, setStoredQuote] = React.useState<
    UsdBrlQuoteInfo | undefined
  >(readStoredUsdBrlQuote);
  const { data: autoQuote } = useUsdBrlQuote();

  // Rule A: the automatic quote wins whenever it is available (fresh or
  // cached); the stored manual value only surfaces offline or while the
  // fetch is pending.
  const usdBrlQuote = React.useMemo(
    () => autoQuote ?? storedQuote,
    [autoQuote, storedQuote],
  );

  // One-time migration of data written by older versions of the app.
  React.useEffect(() => {
    migrateLegacyKeys();
  }, []);

  const quotableAssets = storedAssets.filter(
    (a) =>
      a.category === 'stocks-br' ||
      a.category === 'fii' ||
      a.category === 'stocks-us',
  );

  const quotes = useGetAssetsQuotes(quotableAssets);

  const valuedAssets = React.useMemo(() => {
    return storedAssets.map((asset) => {
      const quote = quotes[asset.name];
      if (!quote) return asset;
      return {
        ...asset,
        currentValue:
          quote.currency === 'USD'
            ? quote.price * (usdBrlQuote?.value ?? 1)
            : quote.price,
      };
    });
  }, [storedAssets, quotes, usdBrlQuote]);

  const handleSetUSDBRLQuote = React.useCallback((info: UsdBrlQuoteInfo) => {
    setStoredQuote(info);
    writeJson(STORAGE_KEYS.usdBrlQuote, info);
  }, []);

  const handleAddUserSuggestions = React.useCallback(
    (values: { amount: number }) => {
      const suggestions =
        valuedAssets && objectives
          ? getSuggestions(values.amount, valuedAssets, objectives)
          : [];

      const mergedSuggestions = mergeAssetsAndSuggestions(
        valuedAssets,
        suggestions,
      );

      setInvestmentSuggestions(mergedSuggestions);
      writeJson(STORAGE_KEYS.investmentSuggestion, mergedSuggestions);
    },
    [valuedAssets, objectives],
  );

  const reloadFromStorage = React.useCallback(() => {
    reloadPortfolio();
    setInvestmentSuggestions(readStoredInvestmentSuggestions());
    setStoredQuote(readStoredUsdBrlQuote());
  }, [reloadPortfolio]);

  const { children } = props;

  const value = React.useMemo(
    () => ({
      objectives,
      assets: valuedAssets,
      investmentSuggestion,
      usdBrlQuote,
      handleSetUSDBRLQuote,
      handleAddUserObjectives: setObjectives,
      handleAddUserAsset: addAsset,
      handleEditUserAsset: editAsset,
      handleRemoveUserAsset: removeAsset,
      handleAddUserSuggestions,
      reloadFromStorage,
    }),
    [
      objectives,
      valuedAssets,
      investmentSuggestion,
      usdBrlQuote,
      handleSetUSDBRLQuote,
      setObjectives,
      addAsset,
      editAsset,
      removeAsset,
      handleAddUserSuggestions,
      reloadFromStorage,
    ],
  );

  return (
    <UserInformationContext.Provider value={value}>
      {children}
    </UserInformationContext.Provider>
  );
}
