import { useTranslation } from 'react-i18next';
import type { Category } from '@/interfaces/assets';

/**
 * Single source of translated category labels, keyed by category id.
 * Every place that displays a category name (selects, badges, tables,
 * charts, sliders) resolves its label through these `category.*` keys.
 */
export const CATEGORY_LABEL_KEYS: Record<Category, string> = {
  'fixed-income-br': 'category.fixed-income-br',
  'fixed-income-us': 'category.fixed-income-us',
  'stocks-br': 'category.stocks-br',
  'stocks-us': 'category.stocks-us',
  fii: 'category.fii',
  crypto: 'category.crypto',
};

/** Returns the translated label for one category id. */
export function useCategoryLabel(category: Category): string {
  const { t } = useTranslation();
  return t(CATEGORY_LABEL_KEYS[category]);
}

/** Returns all translated labels keyed by category id. */
export function useCategoryLabels(): Record<Category, string> {
  const { t } = useTranslation();
  return Object.fromEntries(
    Object.entries(CATEGORY_LABEL_KEYS).map(([id, key]) => [id, t(key)]),
  ) as Record<Category, string>;
}
