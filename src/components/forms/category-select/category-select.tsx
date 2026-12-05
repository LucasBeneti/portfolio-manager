import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { Category } from '@/interfaces/assets';
import type { ControllerRenderProps } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useCategoryLabels } from '@/i18n/category-labels';

export function CategorySelect({
  field,
}: {
  field: ControllerRenderProps<
    {
      id: string;
      category: Category;
      name: string;
      quantity: number;
      currentValue: number;
      grade: number;
    },
    'category'
  >;
}) {
  const { t } = useTranslation();
  const categoryLabels = useCategoryLabels();
  const categories = Object.keys(categoryLabels) as Category[];

  return (
    <Select onValueChange={field.onChange} value={field.value}>
      <SelectTrigger className='w-[180px] text-foreground'>
        <SelectValue placeholder={t('assetsForm.categoryPlaceholder')} />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>{t('assetsForm.category')}</SelectLabel>
          {categories.map((category) => (
            <SelectItem key={category} value={category}>
              {categoryLabels[category]}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
