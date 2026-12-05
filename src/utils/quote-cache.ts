import type { StockQuote } from '@/interfaces/stock-quotes';
import { STORAGE_KEYS, readJson, writeJson } from '@/lib/storage';

type CachedQuote = StockQuote & {
  cachedAt: number;
};

function readCache(): Record<string, CachedQuote> {
  return readJson<Record<string, CachedQuote>>(STORAGE_KEYS.quotesCache) ?? {};
}

function writeCache(cache: Record<string, CachedQuote>) {
  writeJson(STORAGE_KEYS.quotesCache, cache);
}

export function getCachedQuote(ticker: string): StockQuote | null {
  const cache = readCache();
  const entry = cache[ticker.toUpperCase()];
  if (!entry) return null;
  return { currency: entry.currency, price: entry.price, ticker: entry.ticker };
}

export function setCachedQuote(ticker: string, quote: StockQuote) {
  const cache = readCache();
  cache[ticker.toUpperCase()] = { ...quote, cachedAt: Date.now() };
  writeCache(cache);
}

export function getCachedQuoteAge(ticker: string): number | null {
  const cache = readCache();
  const entry = cache[ticker.toUpperCase()];
  return entry ? Date.now() - entry.cachedAt : null;
}
