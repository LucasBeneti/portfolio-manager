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
  const rate = formatRate(usdBrlQuote.value);
  const fullContext = `${t('fx.readout', { value: rate })} · ${t('quotes.sourceLabel')}: ${sourceLabel}${age}`;

  return (
    <span
      className='hidden font-mono text-xs tabular-nums text-muted-foreground lg:inline'
      title={fullContext}
      aria-label={fullContext}
    >
      {rate}
    </span>
  );
}
