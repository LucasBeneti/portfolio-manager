import { Badge } from '../ui/badge';
import { CATEGORY_BADGE_COLOR } from '@/constants/category';
import { type Category } from '../../interfaces/assets';
import { CATEGORY_LABEL_KEYS } from '@/i18n/category-labels';
import { useTranslation } from 'react-i18next';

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
  const styling = mappedAsset?.styling || '';
  return (
    <Badge className={[styling, className].filter(Boolean).join(' ')}>
      {assetTitle}
    </Badge>
  );
}
