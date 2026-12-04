import * as React from 'react';
import type {
  Asset,
  UserObjectives,
  Suggestion,
  InvestmentData,
} from '@/interfaces';
import { UserInformationContext } from './UserInformationContext';
import {
  getSuggestions,
  mergeAssetsAndSuggestions,
} from '@/utils/suggestions/current-state';
import { LOCAL_STORAGE_PREFIX } from '@/contants/user-data';
import { useGetAssetsQuotes } from '@/queries/useGetAssetsQuotes';

function readStoredValue<T>(key: string): T | undefined {
  const raw = localStorage.getItem(key);
  if (!raw || raw === 'undefined') {
    return undefined;
  }

  try {
    return JSON.parse(raw) as T;
  } catch (error) {
    console.error(`Não foi possível ler ${key} do localStorage.`, error);
    return undefined;
  }
}

function readStoredArray<T>(key: string): Array<T> | undefined {
  const value = readStoredValue<unknown>(key);
  if (value === undefined) {
    return undefined;
  }

  if (!Array.isArray(value)) {
    console.error(`O valor de ${key} não é uma lista; ignorando.`);
    return undefined;
  }

  return value as Array<T>;
}

export function UserInformationProvider(props: React.PropsWithChildren) {
  const [userObjectives, setUserObjectives] = React.useState<UserObjectives>();
  const [userAssets, setUserAssets] = React.useState<Array<Asset>>([]);
  const [userSuggestions, setUserSuggestions] = React.useState<
    Array<Suggestion>
  >([]);
  const [investmentSuggestion, setInvestmentSuggestions] = React.useState<
    Array<InvestmentData>
  >([]);
  const [usdBrlQuote, setUsdBrlQuote] = React.useState<number>();

  const quotableAssets = userAssets?.filter((a) => {
    if (
      a.category === 'stocks-br' ||
      a.category === 'fii' ||
      a.category === 'stocks-us'
    ) {
      return a;
    }
  });

  const quotes = useGetAssetsQuotes(quotableAssets);

  const updatedAssets = React.useMemo(() => {
    return userAssets.map((asset) => {
      const quote = quotes[asset.name];
      if (quote) {
        asset.currentValue =
          quote.currency === 'USD'
            ? quote.price * (usdBrlQuote ?? 1)
            : quote.price;
      }

      return asset;
    });
  }, [userAssets, quotes, usdBrlQuote]);

  function handleSetUSDBRLQuote(value: { usdBrlQuote: number }) {
    const { usdBrlQuote } = value;
    setUsdBrlQuote(usdBrlQuote);
    localStorage.setItem(
      `${LOCAL_STORAGE_PREFIX}USDBRL`,
      JSON.stringify(usdBrlQuote)
    );
  }

  const loadFromStorage = React.useCallback(() => {
    const investmentSuggestionKey = `${LOCAL_STORAGE_PREFIX}investmentSuggestion`;
    const legacyInvestmentSuggestionKey = `${LOCAL_STORAGE_PREFIX}investmentSuggestio`;
    const legacyInvestmentSuggestion = localStorage.getItem(
      legacyInvestmentSuggestionKey
    );

    // The suggestion was historically written under a misspelled key.
    // Move it to the correct key once, so reloads and exports can find it.
    if (
      legacyInvestmentSuggestion &&
      legacyInvestmentSuggestion !== 'undefined'
    ) {
      if (!localStorage.getItem(investmentSuggestionKey)) {
        localStorage.setItem(
          investmentSuggestionKey,
          legacyInvestmentSuggestion
        );
      }
      localStorage.removeItem(legacyInvestmentSuggestionKey);
    }

    const storedUserAssets = readStoredArray<Asset>(
      `${LOCAL_STORAGE_PREFIX}userAssets`
    );
    const storedUserObjectives = readStoredValue<unknown>(
      `${LOCAL_STORAGE_PREFIX}userObjectives`
    );
    const storedUserSuggestions = readStoredArray<Suggestion>(
      `${LOCAL_STORAGE_PREFIX}userSuggestions`
    );
    const storedInvestmentSuggestion = readStoredArray<InvestmentData>(
      investmentSuggestionKey
    );
    const storedUsdBrlQuote = readStoredValue<number | string>(
      `${LOCAL_STORAGE_PREFIX}USDBRL`
    );

    if (storedUserAssets) {
      setUserAssets(storedUserAssets);
    }

    if (
      storedUserObjectives &&
      typeof storedUserObjectives === 'object' &&
      !Array.isArray(storedUserObjectives)
    ) {
      setUserObjectives(storedUserObjectives as UserObjectives);
    }

    if (storedInvestmentSuggestion) {
      setInvestmentSuggestions(storedInvestmentSuggestion);
    }

    if (storedUserSuggestions) {
      setUserSuggestions(storedUserSuggestions);
    }

    const usdBrlQuote = Number(storedUsdBrlQuote);
    if (storedUsdBrlQuote !== undefined && Number.isFinite(usdBrlQuote)) {
      setUsdBrlQuote(usdBrlQuote);
    }
  }, []);

  React.useEffect(() => {
    loadFromStorage();
  }, [loadFromStorage]);

  const handleAddUserObjectives = React.useCallback((data: UserObjectives) => {
    setUserObjectives(data);
    localStorage.setItem(
      `${LOCAL_STORAGE_PREFIX}userObjectives`,
      JSON.stringify(data)
    );
  }, []);

  const handleAddUserAsset = React.useCallback(
    (newAsset: Asset) => {
      const updatedAssets = [...userAssets, newAsset];
      setUserAssets(updatedAssets);
      localStorage.setItem(
        `${LOCAL_STORAGE_PREFIX}userAssets`,
        JSON.stringify(updatedAssets)
      );
    },
    [userAssets]
  );

  const handleEditUserAsset = React.useCallback(
    (asset: Asset) => {
      const newArray = userAssets.map((a) => {
        if (a.id === asset.id) {
          return asset;
        }
        return a;
      });
      setUserAssets(newArray);
      localStorage.setItem(
        `${LOCAL_STORAGE_PREFIX}userAssets`,
        JSON.stringify(newArray)
      );
    },
    [userAssets]
  );

  const handleRemoveUserAsset = React.useCallback(
    (assetId: string) => {
      const updatedArr = userAssets.filter((a) => a.id !== assetId);

      setUserAssets(updatedArr);
      localStorage.setItem(
        `${LOCAL_STORAGE_PREFIX}userAssets`,
        JSON.stringify(updatedArr)
      );
    },
    [userAssets]
  );

  const handleAddUserSuggestions = React.useCallback(
    (values: { amount: number }) => {
      const suggestions =
        userAssets && userObjectives
          ? getSuggestions(values.amount, userAssets, userObjectives)
          : [];

      const mergedSuggestions = mergeAssetsAndSuggestions(
        userAssets,
        suggestions
      );

      setUserSuggestions(suggestions);
      localStorage.setItem(
        `${LOCAL_STORAGE_PREFIX}userSuggestions`,
        JSON.stringify(suggestions)
      );
      setInvestmentSuggestions(mergedSuggestions);
      localStorage.setItem(
        `${LOCAL_STORAGE_PREFIX}investmentSuggestion`,
        JSON.stringify(mergedSuggestions)
      );
    },
    [userAssets, userObjectives]
  );

  const { children } = props;

  const value = {
    objectives: userObjectives,
    assets: updatedAssets,
    suggestions: userSuggestions,
    investmentSuggestion,
    usdBrlQuote,
    handleAddUserObjectives,
    handleAddUserAsset,
    handleEditUserAsset,
    handleRemoveUserAsset,
    handleAddUserSuggestions,
    handleSetUSDBRLQuote,
    reloadFromStorage: loadFromStorage,
  };
  return (
    <UserInformationContext.Provider value={value}>
      {children}
    </UserInformationContext.Provider>
  );
}
