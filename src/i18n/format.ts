import i18n from 'i18next';
import { DEFAULT_LOCALE } from './';

const CURRENCY_OPTIONS = { style: 'currency', currency: 'BRL' } as const;

const QUANTITY_OPTIONS = { maximumFractionDigits: 8 } as const;

const UNITS_OPTIONS = {
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
} as const;

const formatters = new Map<string, Intl.NumberFormat>();

function getFormatter(locale: string, options: Intl.NumberFormatOptions) {
  const key = `${locale}:${JSON.stringify(options)}`;
  let formatter = formatters.get(key);
  if (!formatter) {
    formatter = new Intl.NumberFormat(locale, options);
    formatters.set(key, formatter);
  }
  return formatter;
}

function currentLocale(): string {
  return i18n.resolvedLanguage ?? DEFAULT_LOCALE;
}

export function formatCurrency(value: number): string {
  return getFormatter(currentLocale(), CURRENCY_OPTIONS).format(value);
}

export function formatQuantity(value: number): string {
  return getFormatter(currentLocale(), QUANTITY_OPTIONS).format(value);
}

export function formatUnits(value: number): string {
  return getFormatter(currentLocale(), UNITS_OPTIONS).format(value);
}
