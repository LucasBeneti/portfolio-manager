import { CustomDialog } from '@/components/custom-dialog/custom-dialog';
import { USDQuoteForm } from '@/components/usd-quote-form/USDQuoteForm';
import { useTranslation } from 'react-i18next';

type DollarQuoteDialogProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function DollarQuoteDialog(props: DollarQuoteDialogProps) {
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
