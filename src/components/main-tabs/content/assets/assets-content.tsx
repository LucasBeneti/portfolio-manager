import { PortfolioAllocationChart } from '@/components/portfolio-allocation-chart/PortfolioAllocationChart';
import AssetsTable from '@/components/tables/assets/page';
import { Button } from '@/components/ui/button';
import { useDialogContext } from '@/context/dialog';
import { useUserInformation } from '@/context/user-information';
import { Plus } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export function AssetsContent() {
  const { handleOpenNewAssetDialog } = useDialogContext();
  const { assets } = useUserInformation();
  const { t } = useTranslation();
  const hasAssets = Boolean(assets?.length);
  return (
    <section className='flex flex-col xl:flex-row gap-4'>
      <section className='flex-1 min-w-0'>
        <section className='flex justify-between items-center gap-3'>
          <p className='text-foreground text-2xl font-black'>
            {t('assetsContent.heading')}
          </p>
          <Button onClick={() => handleOpenNewAssetDialog()}>
            <Plus />
            {t('assetsContent.addAsset')}
          </Button>
        </section>
        <AssetsTable />
      </section>
      {hasAssets && (
        <section className='flex justify-between items-center self-stretch xl:self-baseline'>
          <PortfolioAllocationChart />
        </section>
      )}
    </section>
  );
}
