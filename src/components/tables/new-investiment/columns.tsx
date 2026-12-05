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
    header: 'Ticker',
    cell: ({ row }) => {
      const ticker = row.getValue('ticker') as string;
      return (
        <div className='font-mono uppercase max-w-24 overflow-hidden text-ellipsis'>
          {ticker}
        </div>
      );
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
        <div className='text-right'>{formatCurrency(amount)}</div>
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
        <div className='text-right'>{formatCurrency(price)}</div>
      );
    },
  },
  {
    accessorKey: 'grade',
    header: () => (
      <div className='text-wrap text-center'>{i18n.t('tables.colGrade')}</div>
    ),
    cell: ({ row }) => {
      const grade = row.getValue('grade') as number;
      return (
        <div className='text-center'>
          <span
            className={`px-2 py-1 rounded text-sm font-medium ${
              grade >= 8
                ? 'bg-green-100 text-green-800'
                : grade >= 6
                  ? 'bg-yellow-100 text-yellow-800'
                  : 'bg-red-100 text-red-800'
            }`}
          >
            {grade.toFixed(1)}
          </span>
        </div>
      );
    },
  },
  {
    accessorKey: 'suggestedInvestimentAmount',
    header: () => (
      <div className='max-w-24 text-wrap text-right'>
        {i18n.t('tables.colSuggestedAmount')}
      </div>
    ),
    cell: ({ row }) => {
      const amount = row.getValue('suggestedInvestimentAmount') as number;
      return (
        <div className='text-right'>{formatCurrency(amount)}</div>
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
      return (
        <div className='text-right'>{formatUnits(units)}</div>
      );
    },
  },
];
