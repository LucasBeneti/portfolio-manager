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
      className='relative rounded-lg border bg-card px-3 py-2.5 text-foreground shadow-1'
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
      <div className='flex items-center gap-2 pr-7'>
        <p
          className='min-w-0 truncate whitespace-nowrap text-sm font-semibold leading-5'
          title={asset.name}
        >
          {asset.name.length > 20 ? `${asset.name.slice(0, 20)}…` : asset.name}
        </p>
        <CategoryBadge
          name={asset.category}
          className='shrink-0 px-2 py-1 text-[10px] leading-none'
        />
      </div>
      <div className='absolute right-1.5 top-1.5 [&_button]:size-7'>
        <AssetsTableContextualMenu asset={asset} />
      </div>
      <dl className='mt-2 grid grid-cols-3 gap-2'>
        <div className='min-w-0'>
          <dt className='text-[10px] uppercase tracking-wide text-muted-foreground'>
            {t('tables.colCurrentValue')}
          </dt>
          <dd
            className='truncate font-mono text-[13px] font-medium tabular-nums'
            title={formatCurrency(asset.currentValue)}
          >
            {formatCurrency(asset.currentValue)}
          </dd>
        </div>
        <div className='min-w-0'>
          <dt className='text-[10px] uppercase tracking-wide text-muted-foreground'>
            {t('tables.colQuantity')}
          </dt>
          <dd
            className='truncate font-mono text-[13px] font-medium tabular-nums'
            title={formatQuantity(asset.quantity)}
          >
            {formatQuantity(asset.quantity)}
          </dd>
        </div>
        <div className='min-w-0'>
          <dt className='text-[10px] uppercase tracking-wide text-muted-foreground'>
            {t('tables.colGrade')}
          </dt>
          <dd
            className='truncate font-mono text-[13px] font-medium tabular-nums'
            title={String(asset.grade)}
          >
            {asset.grade}
          </dd>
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
