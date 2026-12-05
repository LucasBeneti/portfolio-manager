import { useEffect, useState } from 'react';
import i18n from 'i18next';
import { DEFAULT_LOCALE, type SupportedLocale } from './';

/**
 * Subscribes the calling component to `languageChanged` events so that
 * locale-dependent output (formatters, translated copy) re-renders.
 * Returns the active locale; use it in dependency arrays of memoized
 * values that depend on formatting.
 */
export function useLocale(): SupportedLocale {
  const [locale, setLocale] = useState<SupportedLocale>(() => resolveLocale());

  useEffect(() => {
    const handleLanguageChanged = () => {
      setLocale(resolveLocale());
    };
    i18n.on('languageChanged', handleLanguageChanged);
    return () => {
      i18n.off('languageChanged', handleLanguageChanged);
    };
  }, []);

  return locale;
}

/**
 * Same subscription as `useLocale`, for components that only need the
 * re-render and have no use for the value itself.
 */
export function useLocaleSync(): void {
  useLocale();
}

function resolveLocale(): SupportedLocale {
  return (i18n.resolvedLanguage as SupportedLocale) ?? DEFAULT_LOCALE;
}
