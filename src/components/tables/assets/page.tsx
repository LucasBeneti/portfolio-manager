import { useEffect, useState } from 'react';
import { type ColumnFiltersState } from '@tanstack/react-table';
import { ListFilter } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { columns } from './columns';
import { DataTable } from './data-table';
import { useAssetsActions } from '@/hooks/use-assets-actions';
import { useDialogContext } from '@/context/dialog';
import { useUserInformation } from '@/context/user-information';
import { useTranslation } from 'react-i18next';
import { useCategoryLabels } from '@/i18n/category-labels';
import type { Category } from '@/interfaces/assets';

export default function AssetsTable() {
  const { assets } = useUserInformation();
  const { handleEditAsset } = useAssetsActions();
  const { handleOpenNewAssetDialog } = useDialogContext();
  const { t } = useTranslation();
  const categoryLabels = useCategoryLabels();
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);

  const categoryFilter =
    (columnFilters.find((f) => f.id === 'category')?.value as string) || 'all';
  const hasAssets = Boolean(assets?.length);

  useEffect(() => {
    if (!hasAssets && columnFilters.length > 0) {
      setColumnFilters([]);
    }
  }, [hasAssets, columnFilters.length]);

  const categoryLabel =
    categoryFilter === 'all'
      ? null
      : (categoryLabels[categoryFilter as Category] ??
        t('tables.unknownCategory'));

  const emptyState = (
    <div className='flex flex-col items-center gap-3 px-4 py-10 text-center'>
      <div>
        <p className='font-medium text-foreground'>
          {hasAssets
            ? categoryLabel
              ? t('tables.noAssetsInCategory', { category: categoryLabel })
              : t('tables.noAssetsFound')
            : t('tables.emptyPortfolio')}
        </p>
        <p className='mt-1 text-sm text-muted-foreground'>
          {hasAssets
            ? t('tables.adjustFilter')
            : t('tables.emptyPortfolioHint')}
        </p>
      </div>
      {hasAssets ? (
        <Button variant='secondary' onClick={() => setColumnFilters([])}>
          {t('tables.clearFilter')}
        </Button>
      ) : (
        <Button onClick={() => handleOpenNewAssetDialog()}>
          {t('assetsContent.addAsset')}
        </Button>
      )}
    </div>
  );

  return (
    <div className='text-foreground w-full py-4 space-y-3'>
      {hasAssets && (
        <div className='flex items-center gap-2'>
          <ListFilter className='size-4 text-muted-foreground' />
          <Select
            value={categoryFilter}
            onValueChange={(value) => {
              setColumnFilters(
                value === 'all' ? [] : [{ id: 'category', value }],
              );
            }}
          >
            <SelectTrigger
              className='w-[200px]'
              aria-label={t('tables.filterAria')}
            >
              <SelectValue placeholder={t('tables.filterPlaceholder')} />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value='all'>{t('tables.allCategories')}</SelectItem>
                {Object.entries(categoryLabels).map(([key, label]) => (
                  <SelectItem key={key} value={key}>
                    {label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      )}
      <DataTable
        columns={columns}
        data={assets || []}
        columnFilters={columnFilters}
        onColumnFiltersChange={setColumnFilters}
        onRowDoubleClick={handleEditAsset}
        emptyState={emptyState}
      />
    </div>
  );
}
