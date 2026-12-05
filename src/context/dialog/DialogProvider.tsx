import { useState, type PropsWithChildren } from 'react';
import { AssetDialog } from '@/components/main-tabs/content/assets/asset-dialog';
import type { Asset } from '@/interfaces/assets';
import { CustomDialog } from '@/components/custom-dialog/custom-dialog';
import { ImportExportUserDataForm } from '@/components/forms/import-user-data';
import type { HandleOpenNewAssetDialogParams } from './DialogContext';
import { DialogContext } from './DialogContext';
import { USDQuoteForm } from '@/components/USDQuotesForm/USDQuoteForm';
import { useAssetsActions } from '@/hooks/use-assets-actions';
import { Button } from '@/components/ui/button';
import { useTranslation } from 'react-i18next';

/**
 *
 * TODO: implementar um refactor aqui nos modais para ter de uma maneira mais simples
 * qual modal que deve ser aberto de acordo com o botão clicado. Esse monte de useState
 * não tá legal.
 *
 */

export function DialogProvider({ children }: PropsWithChildren) {
  const [openAssetDialog, setOpenDialog] = useState<boolean>(false);
  const [editingData, setEditingData] = useState<Asset>();
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [openExportUserDataDialog, setOpenExportUserDataDialog] =
    useState<boolean>(false);
  const [openDollarQuoteDialog, setOpenDollarQuoteDialog] =
    useState<boolean>(false);
  const [openConfirmDeleteAssetDialog, setOpenConfirmDeleteAssetDialog] =
    useState<boolean>(false);
  const [assetIdToDelete, setAssetIdToDelete] = useState<string>('');

  function handleOpenNewAssetDialog(params?: HandleOpenNewAssetDialogParams) {
    if (params?.assetData) {
      setEditingData(params?.assetData);
    }
    setIsEditing(params?.isEdit || false);
    setOpenDialog(true);
  }

  function handleOpenExportUserDataDialog() {
    setOpenExportUserDataDialog(true);
  }

  function handleOpenDollarQuoteDialog() {
    setOpenDollarQuoteDialog(true);
  }

  function handleOpenConfirmDeleteAssetDialog(id: string) {
    setOpenConfirmDeleteAssetDialog(true);
    setAssetIdToDelete(id);
  }

  function closeAssetDialog() {
    setIsEditing(false);
    setOpenDialog(false);
    setEditingData(undefined);
  }

  function closeExportUserDataDialog() {
    setOpenExportUserDataDialog(false);
  }
  function closeDollarQuoteDialog() {
    setOpenDollarQuoteDialog(false);
  }

  function closeConfirmDeleteAssetDialog() {
    setOpenConfirmDeleteAssetDialog(false);
  }

  const value = {
    handleOpenNewAssetDialog,
    handleOpenExportUserDataDialog,
    handleOpenDollarQuoteDialog,
    handleOpenConfirmDeleteAssetDialog,
    closeDollarQuoteDialog,
    closeExportUserDataDialog,
    closeAssetDialog,
    openAssetDialog,
  };
  return (
    <DialogContext.Provider value={value}>
      {children}
      <AssetDialog
        isOpen={openAssetDialog}
        onClose={closeAssetDialog}
        initialData={editingData}
        isEdit={isEditing}
      />
      <ExportImportUserDataDialog
        isOpen={openExportUserDataDialog}
        onClose={closeExportUserDataDialog}
      />
      <DollarQuoteDialog
        isOpen={openDollarQuoteDialog}
        onClose={closeDollarQuoteDialog}
      />
      <ConfirmDeleteAssetDialog
        isOpen={openConfirmDeleteAssetDialog}
        onClose={closeConfirmDeleteAssetDialog}
        deletingAssetId={assetIdToDelete}
      />
    </DialogContext.Provider>
  );
}
type CommonDialogProps = {
  isOpen: boolean;
  onClose: () => void;
};

function ExportImportUserDataDialog(props: CommonDialogProps) {
  const { isOpen, onClose } = props;
  const { t } = useTranslation();

  return (
    <CustomDialog
      isOpen={isOpen}
      onClose={onClose}
      title={t('dialogs.manageData.title')}
      description={t('dialogs.manageData.description')}
    >
      <ImportExportUserDataForm />
    </CustomDialog>
  );
}

function DollarQuoteDialog(props: CommonDialogProps) {
  const { isOpen, onClose } = props;
  const { t } = useTranslation();
  return (
    <CustomDialog
      isOpen={isOpen}
      onClose={onClose}
      title={t('dialogs.dollarQuote.title')}
      description={t('dialogs.dollarQuote.description')}
    >
      <USDQuoteForm />
    </CustomDialog>
  );
}

type ConfirmDeleteAssetDialogProps = CommonDialogProps & {
  deletingAssetId: string;
};

function ConfirmDeleteAssetDialog(props: ConfirmDeleteAssetDialogProps) {
  const { isOpen, onClose, deletingAssetId } = props;
  const { handleDeleteAsset } = useAssetsActions();
  const { t } = useTranslation();

  function handleConfirmDelete() {
    handleDeleteAsset(deletingAssetId);
    onClose();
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
