'use client';

import {
  useReactTable,
  getCoreRowModel,
  flexRender,
} from '@tanstack/react-table';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { columns } from './columns';
import type { InvestmentData } from '@/interfaces';
import { formatCurrency } from '@/i18n/format';
import { useLocaleSync } from '@/i18n/useLocale';
import { useTranslation } from 'react-i18next';

export function InvestmentTable({ data }: { data?: Array<InvestmentData> }) {
  useLocaleSync();
  const { t } = useTranslation();
  const table = useReactTable({
    data: data || [],
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className='space-y-4'>
      <div className='overflow-hidden rounded-lg border bg-card shadow-1'>
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id} className='font-semibold h-20'>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && 'selected'}
                  className='hover:bg-muted/50 text-foreground'
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className='h-24 text-center text-foreground'
                >
                  {t('tables.noResults')}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {table.getCoreRowModel().rows.length > 0 && (
        <div className='flex flex-col items-end text-sm text-muted-foreground'>
          <div>
            {table.getFilteredRowModel().rows.length > 0 && (
              <span>
                {t('tables.totalInvested')}{' '}
                <span className='font-mono'>
                  {formatCurrency(
                    table
                      .getFilteredRowModel()
                      .rows.reduce(
                        (sum, row) =>
                          sum +
                          (row.getValue('suggestedInvestmentAmount') as number),
                        0,
                      ),
                  )}
                </span>
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
