import { LOCAL_STORAGE_PREFIX } from '@/constants/user-data';

/**
 * Every localStorage key owned by the app, in one place.
 * The prefix is persisted-data identity — renaming it would orphan
 * existing users' data and requires a migration (deferred to the v2
 * storage plan).
 */
export const STORAGE_KEYS = {
  userAssets: `${LOCAL_STORAGE_PREFIX}userAssets`,
  userObjectives: `${LOCAL_STORAGE_PREFIX}userObjectives`,
  userSuggestions: `${LOCAL_STORAGE_PREFIX}userSuggestions`,
  investmentSuggestion: `${LOCAL_STORAGE_PREFIX}investmentSuggestion`,
  usdBrlQuote: `${LOCAL_STORAGE_PREFIX}USDBRL`,
  quotesCache: `${LOCAL_STORAGE_PREFIX}quotesCache`,
  locale: `${LOCAL_STORAGE_PREFIX}locale`,
} as const;

/** Keys written by older versions of the app, migrated once on startup. */
export const LEGACY_STORAGE_KEYS = {
  investmentSuggestion: `${LOCAL_STORAGE_PREFIX}investmentSuggestio`,
} as const;

/**
 * The subset of keys included in the export/import file.
 * Deliberately mirrors the historical export contents (USDBRL and the
 * quotes cache are NOT part of the export).
 */
export const EXPORTABLE_KEYS = [
  STORAGE_KEYS.userAssets,
  STORAGE_KEYS.userObjectives,
  STORAGE_KEYS.userSuggestions,
  STORAGE_KEYS.investmentSuggestion,
] as const;
