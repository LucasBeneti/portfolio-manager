import { AssetsForm } from '@/components/forms/assets-form';
import { CustomDialog } from '@/components/custom-dialog/custom-dialog';
import type { Asset } from '@/interfaces/assets';
import { useTranslation } from 'react-i18next';

type AssetEditDialogProps = {
  isEdit?: boolean;
  initialData?: Asset;
  isOpen: boolean;
  onClose: () => void;
};

export function AssetEditDialog(props: AssetEditDialogProps) {
  const { isOpen, onClose, isEdit } = props;
  const { t } = useTranslation();
  const titleKey = isEdit ? 'dialogs.editAsset.title' : 'dialogs.newAsset.title';
  const descriptionKey = isEdit
    ? 'dialogs.editAsset.description'
    : 'dialogs.newAsset.description';
  return (
    <CustomDialog
      isOpen={isOpen}
      onClose={onClose}
      title={t(titleKey)}
      description={t(descriptionKey)}
    >
      <AssetsForm initialData={props.initialData} isEdit={isEdit} />
    </CustomDialog>
  );
}
