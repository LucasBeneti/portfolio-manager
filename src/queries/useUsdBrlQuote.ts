import { useQuery } from '@tanstack/react-query';
import { STORAGE_KEYS, writeJson } from '@/lib/storage';

export type UsdBrlSource = 'frankfurter' | 'awesomeapi' | 'manual';

export type UsdBrlQuoteInfo = {
  value: number;
  source: UsdBrlSource;
  /** When this quote was fetched or saved. Missing on legacy entries. */
  updatedAt?: number;
};

const FRANKFURTER_URL =
  'https://api.frankfurter.dev/v1/latest?base=USD&symbols=BRL';
const AWESOMEAPI_URL = 'https://economia.awesomeapi.com.br/json/last/USD-BRL';

/**
 * USD→BRL, Frankfurter (ECB daily reference) primary, AwesomeAPI (intraday)
 * fallback. A successful fetch is persisted as the last-known quote — the
 * offline fallback — following the same pattern as the stock-quote cache
 * write inside the quotes query.
 */
async function fetchUsdBrl(): Promise<UsdBrlQuoteInfo> {
  try {
    return await fetchFrankfurter();
  } catch (error) {
    console.warn(
      'Frankfurter FX fetch failed; falling back to AwesomeAPI.',
      error,
    );
    return fetchAwesomeApi();
  }
}

async function fetchFrankfurter(): Promise<UsdBrlQuoteInfo> {
  const res = await fetch(FRANKFURTER_URL);
  if (!res.ok) {
    throw new Error(`Frankfurter FX request failed (${res.status})`);
  }
  const data = await res.json();
  const value = Number(data?.rates?.BRL);
  if (!Number.isFinite(value) || value <= 0) {
    throw new Error('Frankfurter FX returned no usable rate');
  }
  return persist({ value, source: 'frankfurter' });
}

async function fetchAwesomeApi(): Promise<UsdBrlQuoteInfo> {
  const res = await fetch(AWESOMEAPI_URL);
  if (!res.ok) {
    throw new Error(`AwesomeAPI FX request failed (${res.status})`);
  }
  const data = await res.json();
  const value = Number(data?.USDBRL?.bid);
  if (!Number.isFinite(value) || value <= 0) {
    throw new Error('AwesomeAPI FX returned no usable rate');
  }
  return persist({ value, source: 'awesomeapi' });
}

function persist(info: UsdBrlQuoteInfo): UsdBrlQuoteInfo {
  const withTime = { ...info, updatedAt: Date.now() };
  writeJson(STORAGE_KEYS.usdBrlQuote, withTime);
  return withTime;
}

export function useUsdBrlQuote() {
  return useQuery({
    queryKey: ['usd-brl'],
    queryFn: fetchUsdBrl,
    // Daily-ish data: no refetch spam, one fetch per session.
    staleTime: 12 * 60 * 60 * 1000,
    gcTime: 7 * 24 * 60 * 60 * 1000,
    retry: 2,
    refetchOnWindowFocus: false,
  });
}
