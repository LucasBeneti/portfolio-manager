import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import type { Asset } from '@/interfaces';
import type { StockQuote } from '@/interfaces/stock-quotes';
import { getCachedQuote, setCachedQuote } from '@/utils/quote-cache';

const BFF_URL = import.meta.env.VITE_BFF_URL || 'http://localhost:3001';

type BffResponse = {
  quotes: Record<string, StockQuote>;
};

function groupByMarket(assets: Asset[]) {
  const br: string[] = [];
  const us: string[] = [];
  for (const a of assets) {
    if (a.category === 'stocks-br' || a.category === 'fii') {
      br.push(a.name);
    } else if (a.category === 'stocks-us') {
      us.push(a.name);
    }
  }
  return { br, us };
}

function buildFromCache(tickers: string[]): Record<string, StockQuote> {
  const initial: Record<string, StockQuote> = {};
  for (const ticker of tickers) {
    const cached = getCachedQuote(ticker);
    if (cached) initial[ticker] = cached;
  }
  return initial;
}

async function fetchBatch(
  market: 'br' | 'us',
  tickers: string[]
): Promise<Record<string, StockQuote>> {
  const res = await fetch(`${BFF_URL}/api/quotes/${market}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ tickers }),
  });
  if (!res.ok) throw new Error(`${market} batch failed`);
  const data: BffResponse = await res.json();

  // Cache write happens here — inside the query function, only on success,
  // never during render.
  for (const quote of Object.values(data.quotes)) {
    setCachedQuote(quote.ticker, quote);
  }

  return data.quotes;
}

export function useGetAssetsQuotes(
  assets?: Asset[]
): Record<string, StockQuote> {
  const { br, us } = groupByMarket(assets ?? []);

  const brQuery = useQuery({
    queryKey: ['quotes', 'br', br],
    queryFn: () => fetchBatch('br', br),
    initialData: () => buildFromCache(br),
    staleTime: 4 * 60 * 60 * 1000,
    gcTime: 4 * 60 * 60 * 1000,
    enabled: br.length > 0,
  });

  const usQuery = useQuery({
    queryKey: ['quotes', 'us', us],
    queryFn: () => fetchBatch('us', us),
    initialData: () => buildFromCache(us),
    staleTime: 6 * 60 * 60 * 1000,
    gcTime: 6 * 60 * 60 * 1000,
    enabled: us.length > 0,
  });

  // Stable identity between renders — consumers memoize on this object.
  return useMemo(() => {
    const quotes: Record<string, StockQuote> = {};

    for (const quote of Object.values(brQuery.data ?? {})) {
      quotes[quote.ticker] = quote;
    }
    for (const quote of Object.values(usQuery.data ?? {})) {
      quotes[quote.ticker] = quote;
    }

    return quotes;
  }, [brQuery.data, usQuery.data]);
}
