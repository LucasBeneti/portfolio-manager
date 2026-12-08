import { CATEGORY_BADGE_COLOR } from '@/constants/category';
import { type Category } from '../../interfaces/assets';
import { CATEGORY_LABEL_KEYS } from '@/i18n/category-labels';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils';

type CategoryBadgeProps = {
  name: Category;
  color?: string;
  className?: string;
};
export function CategoryBadge(props: CategoryBadgeProps) {
  const { name, className } = props;
  const { t } = useTranslation();
  const mappedAsset = CATEGORY_BADGE_COLOR[name];
  const labelKey = CATEGORY_LABEL_KEYS[name];
  const assetTitle = labelKey ? t(labelKey) : name;
  const chartColor = mappedAsset?.chartColor;

  return (
    <span
      data-slot='category-badge'
      className={cn(
        'category-badge inline-flex items-center rounded-pill border px-2.5 py-0.5 text-xs font-medium',
        className,
      )}
      style={
        chartColor
          ? ({ '--badge-color': chartColor } as React.CSSProperties)
          : undefined
      }
    >
      {assetTitle}
    </span>
  );
}
