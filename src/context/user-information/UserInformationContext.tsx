import { createContext } from 'react';
import type { Asset, InvestmentData, UserObjectives } from '@/interfaces';

type UserInformationContextValue = {
  objectives?: UserObjectives;
  assets?: Array<Asset>;
  investmentSuggestion?: Array<InvestmentData>;
  usdBrlQuote?: number;
  handleSetUSDBRLQuote: (v: { usdBrlQuote: number }) => void;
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
