import { useDialogContext } from '@/context/dialog';
import type { Asset } from '@/interfaces/assets';

export function useAssetsActions() {
  const { openDialog } = useDialogContext();

  function handleEditAsset(data: Asset) {
    openDialog({ type: 'asset-edit', asset: data, isEdit: true });
  }

  return {
    handleEditAsset,
  };
}
