import { PortfolioAllocationChart } from '@/components/portfolio-allocation-chart/PortfolioAllocationChart';
import AssetsTable from '@/components/tables/assets/page';
import { Button } from '@/components/ui/button';
import { useDialogContext } from '@/context/dialog';
import { useUserInformation } from '@/context/user-information';
import { TriangleAlert } from 'lucide-react';
import { Plus } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export function AssetsContent() {
  const { openDialog } = useDialogContext();
  const { assets, fxMissing } = useUserInformation();
  const { t } = useTranslation();
  const hasAssets = Boolean(assets?.length);
  return (
    <section className='flex flex-col gap-4 xl:flex-row'>
      <section className='min-w-0 flex-1'>
        <section className='flex justify-between items-center gap-3'>
          <p className='text-foreground text-2xl font-semibold'>
            {t('assetsContent.heading')}
          </p>
          <Button onClick={() => openDialog({ type: 'asset-edit' })}>
            <Plus />
            {t('assetsContent.addAsset')}
          </Button>
        </section>
        {fxMissing && (
          <p className='text-amber-800 dark:text-amber-300 text-sm flex items-center gap-2 mt-2'>
            <TriangleAlert className='size-4 shrink-0' aria-hidden='true' />
            {t('fx.unavailable')}
          </p>
        )}
        <AssetsTable />
      </section>
      {hasAssets && (
        <section className='order-first flex items-center justify-center self-stretch xl:order-last xl:w-[320px] xl:shrink-0 xl:self-start'>
          <PortfolioAllocationChart />
        </section>
      )}
    </section>
  );
}
