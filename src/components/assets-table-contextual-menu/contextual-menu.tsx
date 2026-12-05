import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '../ui/button';
import { MoreHorizontal } from 'lucide-react';
import { useAssetsActions } from '@/hooks/use-assets-actions';
import type { Asset } from '@/interfaces';
import { useDialogContext } from '@/context/dialog';
import { useTranslation } from 'react-i18next';

export function AssetsTableContextualMenu({ asset }: { asset: Asset }) {
  const { handleEditAsset } = useAssetsActions();
  const { openDialog } = useDialogContext();
  const { t } = useTranslation();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant='ghost' className='h-8 w-8 p-0'>
          <span className='sr-only'>{t('nav.openMenu')}</span>
          <MoreHorizontal className='h-4 w-4' />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align='end'>
        <DropdownMenuItem
          onClick={() => handleEditAsset(asset)}
          className='text-foreground'
        >
          {t('common.edit')}
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={() =>
            openDialog({ type: 'confirm-delete', assetId: asset.id })
          }
          className='dark:text-red-400'
        >
          {t('common.delete')}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
