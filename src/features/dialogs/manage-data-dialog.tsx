import { CustomDialog } from '@/components/custom-dialog/custom-dialog';
import { ImportExportUserDataForm } from '@/components/forms/import-user-data';
import { useTranslation } from 'react-i18next';

type ManageDataDialogProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function ManageDataDialog(props: ManageDataDialogProps) {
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
