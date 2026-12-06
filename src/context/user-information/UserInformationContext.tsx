import { createContext } from 'react';
import type { Asset, InvestmentData, UserObjectives } from '@/interfaces';
import type { UsdBrlQuoteInfo } from '@/queries/useUsdBrlQuote';

type UserInformationContextValue = {
  objectives?: UserObjectives;
  assets?: Array<Asset>;
  investmentSuggestion?: Array<InvestmentData>;
  usdBrlQuote?: UsdBrlQuoteInfo;
  handleSetUSDBRLQuote: (v: UsdBrlQuoteInfo) => void;
  handleAddUserObjectives: (d: UserObjectives) => void;
  handleAddUserAsset: (d: Asset) => void;
  handleEditUserAsset: (d: Asset) => void;
  handleRemoveUserAsset: (id: string) => void;
  handleAddUserSuggestions: (values: { amount: number }) => void;
  reloadFromStorage: () => void;
};

export const UserInformationContext = createContext<
  UserInformationContextValue | undefined
>(undefined);
