import { EXPORTABLE_KEYS, LEGACY_STORAGE_KEYS, STORAGE_KEYS } from './keys';

export { EXPORTABLE_KEYS, LEGACY_STORAGE_KEYS, STORAGE_KEYS };

/**
 * Centralized localStorage access. All JSON (de)serialization and error
 * handling for storage lives here — call sites never touch localStorage
 * directly.
 */

export function readRaw(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    // Storage might be unavailable (private mode, quota).
    return null;
  }
}

export function writeRaw(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Storage might be unavailable (private mode, quota).
  }
}

export function removeKey(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch {
    // Storage might be unavailable (private mode, quota).
  }
}

export function readJson<T>(key: string): T | undefined {
  const raw = readRaw(key);
  if (!raw || raw === 'undefined') {
    return undefined;
  }

  try {
    return JSON.parse(raw) as T;
  } catch (error) {
    console.error(`Não foi possível ler ${key} do localStorage.`, error);
    return undefined;
  }
}

export function readJsonArray<T>(key: string): Array<T> | undefined {
  const value = readJson<unknown>(key);
  if (value === undefined) {
    return undefined;
  }

  if (!Array.isArray(value)) {
    console.error(`O valor de ${key} não é uma lista; ignorando.`);
    return undefined;
  }

  return value as Array<T>;
}

export function writeJson(key: string, value: unknown): void {
  writeRaw(key, JSON.stringify(value));
}

/**
 * One-time migrations for data written by older versions of the app.
 * Idempotent — safe to call on every startup and reload.
 */
export function migrateLegacyKeys(): void {
  const legacy = readRaw(LEGACY_STORAGE_KEYS.investmentSuggestion);
  if (legacy && legacy !== 'undefined') {
    if (!readRaw(STORAGE_KEYS.investmentSuggestion)) {
      writeRaw(STORAGE_KEYS.investmentSuggestion, legacy);
    }
    removeKey(LEGACY_STORAGE_KEYS.investmentSuggestion);
  }
}
