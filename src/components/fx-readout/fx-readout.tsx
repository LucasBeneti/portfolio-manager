import { useUserInformation } from '@/context/user-information';
import { formatRate, formatRelativeAge } from '@/i18n/format';
import type { UsdBrlQuoteInfo } from '@/queries/useUsdBrlQuote';
import { useTranslation } from 'react-i18next';

const SOURCE_LABEL_KEYS: Record<UsdBrlQuoteInfo['source'], string> = {
  frankfurter: 'quotes.sourceFrankfurter',
  awesomeapi: 'quotes.sourceAwesomeapi',
  manual: 'quotes.sourceManual',
};

export function FxReadout() {
  const { t } = useTranslation();
  const { usdBrlQuote } = useUserInformation();

  if (!usdBrlQuote) {
    return null;
  }

  const sourceLabel = t(SOURCE_LABEL_KEYS[usdBrlQuote.source]);
  const updatedAt = usdBrlQuote.updatedAt;
  const age = updatedAt
    ? ` · ${t('quotes.updatedAt', { when: formatRelativeAge(updatedAt) })}`
    : '';

  return (
    <span
      className='hidden text-xs text-muted-foreground lg:inline'
      title={`${t('quotes.sourceLabel')}: ${sourceLabel}${age}`}
    >
      {t('fx.readout', { value: formatRate(usdBrlQuote.value) })}
      <span className='hidden xl:inline'>
        {' '}
        · {sourceLabel}
        {age}
      </span>
    </span>
  );
}
