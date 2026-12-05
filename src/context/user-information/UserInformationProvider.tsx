import * as React from 'react';
import type { Suggestion, InvestmentData } from '@/interfaces';
import { UserInformationContext } from './UserInformationContext';
import {
  getSuggestions,
  mergeAssetsAndSuggestions,
} from '@/utils/suggestions/current-state';
import { useGetAssetsQuotes } from '@/queries/useGetAssetsQuotes';
import { usePortfolioState } from '@/features/portfolio/state/portfolio-store';
import {
  STORAGE_KEYS,
  migrateLegacyKeys,
  readJson,
  readJsonArray,
  writeJson,
} from '@/lib/storage';

function readStoredSuggestions(): Array<Suggestion> {
  return readJsonArray<Suggestion>(STORAGE_KEYS.userSuggestions) ?? [];
}

function readStoredInvestmentSuggestions(): Array<InvestmentData> {
  return (
    readJsonArray<InvestmentData>(STORAGE_KEYS.investmentSuggestion) ?? []
  );
}

function readStoredUsdBrlQuote(): number | undefined {
  const stored = readJson<number | string>(STORAGE_KEYS.usdBrlQuote);
  const quote = Number(stored);
  return stored !== undefined && Number.isFinite(quote) ? quote : undefined;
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

  const [userSuggestions, setUserSuggestions] = React.useState<Array<Suggestion>>(
    readStoredSuggestions,
  );
  const [investmentSuggestion, setInvestmentSuggestions] = React.useState<
    Array<InvestmentData>
  >(readStoredInvestmentSuggestions);
  const [usdBrlQuote, setUsdBrlQuote] = React.useState<number | undefined>(
    readStoredUsdBrlQuote,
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

  // NOTE (P2 will fix): this overlay currently mutates the stored asset
  // objects in place — kept as-is in P1 to stay behavior-preserving.
  const updatedAssets = React.useMemo(() => {
    return storedAssets.map((asset) => {
      const quote = quotes[asset.name];
      if (quote) {
        asset.currentValue =
          quote.currency === 'USD'
            ? quote.price * (usdBrlQuote ?? 1)
            : quote.price;
      }

      return asset;
    });
  }, [storedAssets, quotes, usdBrlQuote]);

  const handleSetUSDBRLQuote = React.useCallback(
    (value: { usdBrlQuote: number }) => {
      setUsdBrlQuote(value.usdBrlQuote);
      writeJson(STORAGE_KEYS.usdBrlQuote, value.usdBrlQuote);
    },
    [],
  );

  const handleAddUserSuggestions = React.useCallback(
    (values: { amount: number }) => {
      const suggestions =
        storedAssets && objectives
          ? getSuggestions(values.amount, storedAssets, objectives)
          : [];

      const mergedSuggestions = mergeAssetsAndSuggestions(
        storedAssets,
        suggestions
      );

      setUserSuggestions(suggestions);
      writeJson(STORAGE_KEYS.userSuggestions, suggestions);
      setInvestmentSuggestions(mergedSuggestions);
      writeJson(STORAGE_KEYS.investmentSuggestion, mergedSuggestions);
    },
    [storedAssets, objectives]
  );

  const reloadFromStorage = React.useCallback(() => {
    reloadPortfolio();
    setUserSuggestions(readStoredSuggestions());
    setInvestmentSuggestions(readStoredInvestmentSuggestions());
    setUsdBrlQuote(readStoredUsdBrlQuote());
  }, [reloadPortfolio]);

  const { children } = props;

  const value = React.useMemo(
    () => ({
      objectives,
      assets: updatedAssets,
      suggestions: userSuggestions,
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
      updatedAssets,
      userSuggestions,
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
