import { type ColumnDef } from '@tanstack/react-table';
import type { Asset } from '@/interfaces/assets';
import { CategoryBadge } from '../../category-badge/category-badge';
import type { Category } from '../../../interfaces/assets';
import { AssetsTableContextualMenu } from '@/components/assets-table-contextual-menu/contextual-menu';
import { formatCurrency } from '@/i18n/format';
import i18n from 'i18next';

export const columns: ColumnDef<Asset>[] = [
  {
    accessorKey: 'id',
    header: 'ID',
    enableHiding: false,
  },
  {
    accessorKey: 'category',
    header: () => (
      <div className='text-left'>{i18n.t('tables.colCategory')}</div>
    ),
    filterFn: 'equalsString',
    cell: ({ row }) => {
      const category = row.getValue('category') as Category;

      return <CategoryBadge name={category} />;
    },
  },
  {
    accessorKey: 'name',
    header: () => i18n.t('tables.colName'),
  },
  {
    accessorKey: 'currentValue',
    header: () => (
      <div className='text-right'>{i18n.t('tables.colCurrentValue')}</div>
    ),
    cell: ({ row }) => {
      const currentValue = parseFloat(row.getValue('currentValue'));
      const formatted = formatCurrency(currentValue);

      return (
        <div className='text-right font-mono font-medium'>{formatted}</div>
      );
    },
  },
  {
    accessorKey: 'quantity',
    header: () => (
      <div className='text-right'>{i18n.t('tables.colQuantity')}</div>
    ),
    cell: ({ row }) => {
      const currentValue = parseFloat(row.getValue('quantity'));

      return (
        <div className='text-right font-mono font-medium'>{currentValue}</div>
      );
    },
  },
  {
    accessorKey: 'grade',
    header: () => <div className='text-right'>{i18n.t('tables.colGrade')}</div>,
    cell: ({ row }) => {
      const grade = parseFloat(row.getValue('grade'));

      return <div className='text-right font-mono font-medium'>{grade}</div>;
    },
  },
  {
    id: 'actions',
    header: () => (
      <span className='sr-only'>{i18n.t('tables.colActions')}</span>
    ),
    cell: ({ row }) => {
      const asset = row.original;
      return <AssetsTableContextualMenu asset={asset} />;
    },
  },
];
