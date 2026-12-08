import type { ColumnDef } from '@tanstack/react-table';
import { CategoryBadge } from '@/components/category-badge/category-badge';
import type { Category, InvestmentData } from '@/interfaces';
import { formatCurrency, formatUnits } from '@/i18n/format';
import i18n from 'i18next';

export const columns: ColumnDef<InvestmentData>[] = [
  {
    accessorKey: 'category',
    header: () => (
      <div className='mx-3 text-left'>{i18n.t('tables.colCategory')}</div>
    ),
    cell: ({ row }) => {
      const category = row.getValue('category') as string;
      return <CategoryBadge name={category as Category} className='mx-3' />;
    },
  },
  {
    accessorKey: 'ticker',
    header: () => i18n.t('tables.colName'),
    cell: ({ row }) => {
      const ticker = row.getValue('ticker') as string;
      return <div className='break-words'>{ticker}</div>;
    },
  },
  {
    accessorKey: 'currentAmount',
    header: () => (
      <div className='max-w-24 text-wrap text-right'>
        {i18n.t('tables.colCurrent')}
      </div>
    ),
    cell: ({ row }) => {
      const amount = row.getValue('currentAmount') as number;
      return (
        <div className='text-right font-mono'>{formatCurrency(amount)}</div>
      );
    },
  },
  {
    accessorKey: 'currentPrice',
    header: () => (
      <div className='max-w-24 text-wrap text-right'>
        {i18n.t('tables.colCurrentPrice')}
      </div>
    ),
    cell: ({ row }) => {
      const price = row.getValue('currentPrice') as number;
      return (
        <div className='text-right font-mono'>{formatCurrency(price)}</div>
      );
    },
  },
  {
    accessorKey: 'grade',
    header: () => (
      <div className='text-wrap text-right'>{i18n.t('tables.colGrade')}</div>
    ),
    cell: ({ row }) => {
      const grade = row.getValue('grade') as number;
      return (
        <div className='text-right font-mono tabular-nums'>
          {grade.toFixed(1)}
        </div>
      );
    },
  },
  {
    accessorKey: 'suggestedInvestmentAmount',
    header: () => (
      <div className='max-w-24 text-wrap text-right'>
        {i18n.t('tables.colSuggestedAmount')}
      </div>
    ),
    cell: ({ row }) => {
      const amount = row.getValue('suggestedInvestmentAmount') as number;
      return (
        <div className='text-right font-mono'>{formatCurrency(amount)}</div>
      );
    },
  },
  {
    accessorKey: 'suggestedUnitsAmount',
    header: () => (
      <div className='max-w-24 text-wrap text-right'>
        {i18n.t('tables.colSuggestedUnits')}
      </div>
    ),
    cell: ({ row }) => {
      const units = row.getValue('suggestedUnitsAmount') as number;
      return <div className='text-right font-mono'>{formatUnits(units)}</div>;
    },
  },
];
