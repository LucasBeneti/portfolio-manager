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

const currencyFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

const quantityFormatter = new Intl.NumberFormat('pt-BR', {
  maximumFractionDigits: 8,
});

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

function AssetCard({
  asset,
  onEdit,
}: {
  asset: Asset;
  onEdit?: (asset: Asset) => void;
}) {
  const lastTapRef = useRef(0);

  return (
    <div
      className='rounded-sm border-2 p-3 text-foreground'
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
          <p className='break-words text-base font-bold'>{asset.name}</p>
          <CategoryBadge name={asset.category} className='mt-1' />
        </div>
        <AssetsTableContextualMenu asset={asset} />
      </div>
      <dl className='mt-3 grid grid-cols-2 gap-x-3 gap-y-2 text-sm'>
        <div className='col-span-2'>
          <dt className='text-xs text-muted-foreground'>Valor atual</dt>
          <dd className='font-medium'>
            {currencyFormatter.format(asset.currentValue)}
          </dd>
        </div>
        <div>
          <dt className='text-xs text-muted-foreground'>Quantidade</dt>
          <dd className='font-medium'>
            {quantityFormatter.format(asset.quantity)}
          </dd>
        </div>
        <div>
          <dt className='text-xs text-muted-foreground'>Nota</dt>
          <dd className='font-medium'>{asset.grade}</dd>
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
      <div className='rounded-sm border-2'>
        {emptyState ?? (
          <p className='px-4 py-10 text-center text-sm text-muted-foreground'>
            Nenhum resultado encontrado.
          </p>
        )}
      </div>
    );
  }

  return (
    <>
      <div className='hidden rounded-sm border-2 lg:block'>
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
