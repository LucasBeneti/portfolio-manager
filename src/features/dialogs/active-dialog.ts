import type { Asset } from '@/interfaces/assets';

/**
 * Which dialog is currently open. The provider keeps a single
 * `ActiveDialog | null` state — one dialog at a time, no boolean soup.
 */
export type ActiveDialog =
  | { type: 'asset-edit'; asset?: Asset; isEdit?: boolean }
  | { type: 'confirm-delete'; assetId: string }
  | { type: 'manage-data' }
  | { type: 'dollar-quote' };
