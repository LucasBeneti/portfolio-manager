import { useUserInformation } from '@/context/user-information';
import { InvestmentTable } from '@/components/tables/new-investiment/data-table';
import { NewInvestimentForm } from './form';
import { useTranslation } from 'react-i18next';

export function NewInvestimentContent() {
  const { investmentSuggestion } = useUserInformation();
  const { t } = useTranslation();

  return (
    <section className='mb-6 max-w-5xl mx-auto'>
      <h3 className='text-2xl text-foreground font-extrabold'>
        {t('newInvestment.heading')}
      </h3>

      <section className='flex flex-col gap-4'>
        <NewInvestimentForm />
        <InvestmentTable data={investmentSuggestion} />
      </section>
    </section>
  );
}
