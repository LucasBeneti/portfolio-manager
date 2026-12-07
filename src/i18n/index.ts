import { startTransition } from 'react';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { STORAGE_KEYS, readRaw, writeRaw } from '@/lib/storage';
import enUS from './locales/en-US.json';

export const SUPPORTED_LOCALES = ['en-US', 'pt-BR'] as const;

export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: SupportedLocale = 'en-US';

export const LOCALE_STORAGE_KEY = STORAGE_KEYS.locale;

let ptBRBundle: Promise<void> | null = null;

async function ensureLocaleLoaded(locale: SupportedLocale): Promise<void> {
  if (
    locale === DEFAULT_LOCALE ||
    i18n.hasResourceBundle(locale, 'translation')
  ) {
    return;
  }

  if (locale === 'pt-BR') {
    if (!ptBRBundle) {
      ptBRBundle = import('./locales/pt-BR.json').then(({ default: ptBR }) => {
        i18n.addResourceBundle('pt-BR', 'translation', ptBR, true, true);
      });
    }
    await ptBRBundle;
  }
}

function readStoredLocale(): SupportedLocale | undefined {
  const stored = readRaw(LOCALE_STORAGE_KEY);
  if (stored && (SUPPORTED_LOCALES as readonly string[]).includes(stored)) {
    return stored as SupportedLocale;
  }
  return undefined;
}

function toSupportedLocale(language?: string | null): SupportedLocale {
  return (SUPPORTED_LOCALES as readonly string[]).includes(language ?? '')
    ? (language as SupportedLocale)
    : DEFAULT_LOCALE;
}

const initialLocale = readStoredLocale() ?? DEFAULT_LOCALE;

i18n.use(initReactI18next).init({
  resources: { 'en-US': { translation: enUS } },
  lng: DEFAULT_LOCALE,
  fallbackLng: DEFAULT_LOCALE,
  interpolation: {
    escapeValue: false,
  },
  react: {
    useSuspense: false,
  },
});

if (initialLocale !== DEFAULT_LOCALE) {
  await ensureLocaleLoaded(initialLocale);
  i18n.changeLanguage(initialLocale);
}

export { i18n };

export async function changeLocale(locale: SupportedLocale) {
  await ensureLocaleLoaded(locale);
  startTransition(() => {
    i18n.changeLanguage(locale);
  });
  writeRaw(LOCALE_STORAGE_KEY, locale);
  document.documentElement.lang = locale;
}

export function getActiveLocale(): SupportedLocale {
  return toSupportedLocale(i18n.resolvedLanguage);
}

document.documentElement.lang = getActiveLocale();
