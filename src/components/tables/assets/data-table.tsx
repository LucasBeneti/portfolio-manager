import { useRef, type ReactNode } from 'react';
import {
  type ColumnDef,
  type ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  useReactTable,
} from '@tanstack/react-table';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { CategoryBadge } from '@/components/category-badge/category-badge';
import { AssetsTableContextualMenu } from '@/components/assets-table-contextual-menu/contextual-menu';
import type { Asset } from '@/interfaces';
import { formatCurrency, formatQuantity } from '@/i18n/format';
import { useLocaleSync } from '@/i18n/useLocale';
import { useTranslation } from 'react-i18next';

interface DataTableProps {
  columns: ColumnDef<Asset>[];
  data: Asset[];
  columnFilters?: ColumnFiltersState;
  onColumnFiltersChange?: (
    updater:
      | ColumnFiltersState
      | ((prev: ColumnFiltersState) => ColumnFiltersState),
  ) => void;
  onRowDoubleClick?: (data: Asset) => void;
  emptyState?: ReactNode;
}

function NoResultsMessage() {
  const { t } = useTranslation();
  return (
    <p className='px-4 py-10 text-center text-sm text-muted-foreground'>
      {t('tables.noResults')}
    </p>
  );
}

function AssetCard({
  asset,
  onEdit,
}: {
  asset: Asset;
  onEdit?: (asset: Asset) => void;
}) {
  const lastTapRef = useRef(0);
  const { t } = useTranslation();

  return (
    <div
      className='rounded-lg border bg-card p-3 text-foreground shadow-1'
      onTouchStart={(event) => {
        if (!onEdit) return;
        if ((event.target as HTMLElement).closest('button')) return;

        const now = Date.now();
        if (now - lastTapRef.current < 300) {
          event.preventDefault();
          onEdit(asset);
          lastTapRef.current = 0;
        } else {
          lastTapRef.current = now;
        }
      }}
    >
      <div className='flex items-start justify-between gap-2'>
        <div className='min-w-0'>
          <p className='break-words text-base font-semibold'>{asset.name}</p>
          <CategoryBadge name={asset.category} className='mt-1' />
        </div>
        <AssetsTableContextualMenu asset={asset} />
      </div>
      <dl className='mt-3 grid grid-cols-2 gap-x-3 gap-y-2 text-sm'>
        <div className='col-span-2'>
          <dt className='text-xs text-muted-foreground'>
            {t('tables.colCurrentValue')}
          </dt>
          <dd className='font-mono font-medium'>
            {formatCurrency(asset.currentValue)}
          </dd>
        </div>
        <div>
          <dt className='text-xs text-muted-foreground'>
            {t('tables.colQuantity')}
          </dt>
          <dd className='font-mono font-medium'>
            {formatQuantity(asset.quantity)}
          </dd>
        </div>
        <div>
          <dt className='text-xs text-muted-foreground'>
            {t('tables.colGrade')}
          </dt>
          <dd className='font-mono font-medium'>{asset.grade}</dd>
        </div>
      </dl>
    </div>
  );
}

export function DataTable({
  columns,
  data,
  columnFilters: externalColumnFilters,
  onColumnFiltersChange: externalOnColumnFiltersChange,
  onRowDoubleClick,
  emptyState,
}: DataTableProps) {
  useLocaleSync();
  const table = useReactTable({
    data,
    columns,
    state: {
      columnFilters: externalColumnFilters,
    },
    onColumnFiltersChange: externalOnColumnFiltersChange,
    initialState: {
      columnVisibility: {
        id: false,
      },
    },
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  const rows = table.getRowModel().rows;

  if (!rows.length) {
    return (
      <div className='rounded-lg border bg-card'>
        {emptyState ?? <NoResultsMessage />}
      </div>
    );
  }

  return (
    <>
      <div className='hidden overflow-hidden rounded-lg border bg-card shadow-1 lg:block'>
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext(),
                          )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <TableRow
                key={row.id}
                data-state={row.getIsSelected() && 'selected'}
                onDoubleClick={
                  onRowDoubleClick
                    ? () => onRowDoubleClick(row.original)
                    : undefined
                }
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <div className='flex flex-col gap-2 lg:hidden'>
        {rows.map((row) => (
          <AssetCard
            key={row.id}
            asset={row.original}
            onEdit={onRowDoubleClick}
          />
        ))}
      </div>
    </>
  );
}
