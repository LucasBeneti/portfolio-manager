import { CustomDialog } from '@/components/custom-dialog/custom-dialog';
import { Button } from '@/components/ui/button';
import { useUserInformation } from '@/context/user-information';
import { useDialogContext } from '@/context/dialog/useDialogContext';
import { useTranslation } from 'react-i18next';

type ConfirmDeleteAssetDialogProps = {
  isOpen: boolean;
  onClose: () => void;
  assetId?: string;
};

export function ConfirmDeleteAssetDialog(props: ConfirmDeleteAssetDialogProps) {
  const { isOpen, onClose, assetId } = props;
  const { handleRemoveUserAsset } = useUserInformation();
  const { closeDialog } = useDialogContext();
  const { t } = useTranslation();

  function handleConfirmDelete() {
    if (assetId) {
      handleRemoveUserAsset(assetId);
    }
    closeDialog();
  }

  return (
    <CustomDialog
      isOpen={isOpen}
      onClose={onClose}
      title={t('dialogs.confirmDelete.title')}
      description={t('dialogs.confirmDelete.description')}
    >
      <div className='flex gap-4 justify-end'>
        <Button type='button' variant='secondary' onClick={onClose}>
          {t('common.cancel')}
        </Button>
        <Button
          type='button'
          variant='destructive'
          onClick={handleConfirmDelete}
        >
          {t('common.delete')}
        </Button>
      </div>
    </CustomDialog>
  );
}
