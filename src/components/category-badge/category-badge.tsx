import { Badge } from '../ui/badge';
import { CATEGORY_BADGE_COLOR } from '@/contants/category';
import { type Category } from '../../interfaces/assets';

type CategoryBadgeProps = {
  name: Category;
  color?: string;
  className?: string;
};
export function CategoryBadge(props: CategoryBadgeProps) {
  const { name, className } = props;
  const mappedAsset = CATEGORY_BADGE_COLOR[name];
  const assetTitle = mappedAsset?.title || name;
  const styling = mappedAsset?.styling || '';
  return (
    <Badge className={[styling, className].filter(Boolean).join(' ')}>
      {assetTitle}
    </Badge>
  );
}
