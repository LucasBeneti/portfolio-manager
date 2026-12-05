import { useCallback, useState } from 'react';
import type { Asset, UserObjectives } from '@/interfaces';
import { STORAGE_KEYS, readJson, readJsonArray, writeJson } from '@/lib/storage';

function readStoredAssets(): Array<Asset> {
  return readJsonArray<Asset>(STORAGE_KEYS.userAssets) ?? [];
}

function readStoredObjectives(): UserObjectives | undefined {
  const stored = readJson<unknown>(STORAGE_KEYS.userObjectives);
  if (stored && typeof stored === 'object' && !Array.isArray(stored)) {
    return stored as UserObjectives;
  }
  return undefined;
}

/**
 * Owns the assets + objectives state, including persistence.
 *
 * State is initialized lazily from localStorage (no mount effect needed);
 * the only storage writes happen in the mutation handlers, computed from the
 * current state before committing — keeping the updaters pure.
 */
export function usePortfolioState() {
  const [assets, setAssets] = useState<Array<Asset>>(readStoredAssets);
  const [objectives, setObjectivesState] = useState<UserObjectives | undefined>(
    readStoredObjectives,
  );

  const addAsset = useCallback(
    (asset: Asset) => {
      const next = [...assets, asset];
      setAssets(next);
      writeJson(STORAGE_KEYS.userAssets, next);
    },
    [assets],
  );

  const editAsset = useCallback(
    (asset: Asset) => {
      const next = assets.map((a) => (a.id === asset.id ? asset : a));
      setAssets(next);
      writeJson(STORAGE_KEYS.userAssets, next);
    },
    [assets],
  );

  const removeAsset = useCallback(
    (assetId: string) => {
      const next = assets.filter((a) => a.id !== assetId);
      setAssets(next);
      writeJson(STORAGE_KEYS.userAssets, next);
    },
    [assets],
  );

  const setObjectives = useCallback((data: UserObjectives) => {
    setObjectivesState(data);
    writeJson(STORAGE_KEYS.userObjectives, data);
  }, []);

  /** Re-reads persisted data into state (used by the import flow). */
  const reload = useCallback(() => {
    setAssets(readStoredAssets());
    setObjectivesState(readStoredObjectives());
  }, []);

  return {
    assets,
    objectives,
    addAsset,
    editAsset,
    removeAsset,
    setObjectives,
    reload,
  };
}
