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

const CATEGORY_LABELS: Record<string, string> = {
  'fixed-income-br': 'Renda Fixa',
  'fixed-income-us': 'Renda Fixa Americana',
  'stocks-br': 'Ações Brasileiras',
  'stocks-us': 'Ações Americanas',
  fii: 'Fundos Imobiliários',
  crypto: 'Criptomoedas',
};

export default function AssetsTable() {
  const { assets } = useUserInformation();
  const { handleEditAsset } = useAssetsActions();
  const { handleOpenNewAssetDialog } = useDialogContext();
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
      : (CATEGORY_LABELS[categoryFilter] ?? 'esta categoria');

  const emptyState = (
    <div className='flex flex-col items-center gap-3 px-4 py-10 text-center'>
      <div>
        <p className='font-medium text-foreground'>
          {hasAssets
            ? categoryLabel
              ? `Nenhum ativo em ${categoryLabel}.`
              : 'Nenhum ativo encontrado.'
            : 'Sua carteira está vazia.'}
        </p>
        <p className='mt-1 text-sm text-muted-foreground'>
          {hasAssets
            ? 'Ajuste o filtro para ver os outros ativos.'
            : 'Cadastre seu primeiro ativo para começar a acompanhar a carteira.'}
        </p>
      </div>
      {hasAssets ? (
        <Button variant='secondary' onClick={() => setColumnFilters([])}>
          Limpar filtro
        </Button>
      ) : (
        <Button onClick={() => handleOpenNewAssetDialog()}>
          Adicionar ativo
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
              aria-label='Filtrar ativos por categoria'
            >
              <SelectValue placeholder='Filtrar por categoria' />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value='all'>Todas categorias</SelectItem>
                {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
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
