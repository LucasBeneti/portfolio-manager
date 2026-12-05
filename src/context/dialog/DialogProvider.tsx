import * as React from 'react';
import type { PropsWithChildren } from 'react';
import { DialogContext } from './DialogContext';
import { AssetEditDialog } from '@/features/dialogs/asset-edit-dialog';
import { ManageDataDialog } from '@/features/dialogs/manage-data-dialog';
import { DollarQuoteDialog } from '@/features/dialogs/dollar-quote-dialog';
import { ConfirmDeleteAssetDialog } from '@/features/dialogs/confirm-delete-asset-dialog';
import type { ActiveDialog } from '@/features/dialogs/active-dialog';

export function DialogProvider({ children }: PropsWithChildren) {
  const [activeDialog, setActiveDialog] = React.useState<ActiveDialog | null>(
    null,
  );

  const openDialog = React.useCallback((dialog: ActiveDialog) => {
    setActiveDialog(dialog);
  }, []);

  const closeDialog = React.useCallback(() => {
    setActiveDialog(null);
  }, []);

  const value = React.useMemo(
    () => ({ activeDialog, openDialog, closeDialog }),
    [activeDialog, openDialog, closeDialog],
  );

  return (
    <DialogContext.Provider value={value}>
      {children}
      <AssetEditDialog
        isOpen={activeDialog?.type === 'asset-edit'}
        onClose={closeDialog}
        initialData={
          activeDialog?.type === 'asset-edit' ? activeDialog.asset : undefined
        }
        isEdit={
          activeDialog?.type === 'asset-edit'
            ? (activeDialog.isEdit ?? false)
            : false
        }
      />
      <ManageDataDialog
        isOpen={activeDialog?.type === 'manage-data'}
        onClose={closeDialog}
      />
      <DollarQuoteDialog
        isOpen={activeDialog?.type === 'dollar-quote'}
        onClose={closeDialog}
      />
      <ConfirmDeleteAssetDialog
        isOpen={activeDialog?.type === 'confirm-delete'}
        onClose={closeDialog}
        assetId={
          activeDialog?.type === 'confirm-delete'
            ? activeDialog.assetId
            : undefined
        }
      />
    </DialogContext.Provider>
  );
}
