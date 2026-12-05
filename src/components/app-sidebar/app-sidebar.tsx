import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
} from '@/components/ui/sidebar';
import { Button } from '../ui/button';
import { Link } from '@tanstack/react-router';
import { useDialogContext } from '@/context/dialog';
import { LanguageToggle } from '@/components/language-toggle/language-toggle';
import { useTranslation } from 'react-i18next';

export function AppSidebar() {
  const { handleOpenExportUserDataDialog, handleOpenDollarQuoteDialog } =
    useDialogContext();
  const { t } = useTranslation();
  return (
    <Sidebar className='dark'>
      <SidebarHeader className='dark' />
      <SidebarContent className='dark flex flex-col gap-8'>
        <SidebarGroup>
          <div className='p-2 flex flex-col gap-4'>
            <Link to='/' className='[&.active]:font-bold'>
              {t('nav.home')}
            </Link>
            <Link to='/portfolio' className='[&.active]:font-bold'>
              {t('nav.portfolio')}
            </Link>
            <Link to='/about' className='[&.active]:font-bold'>
              {t('nav.about')}
            </Link>
          </div>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className='p-4 flex flex-col gap-2'>
        <LanguageToggle />
        <Button
          onClick={handleOpenDollarQuoteDialog}
          className='dark dark:bg-green-600 dark:text-white font-bold'
        >
          {t('nav.dollarQuote')}
        </Button>
        <Button
          onClick={handleOpenExportUserDataDialog}
          className='dark dark:bg-gray-600 dark:text-white font-bold'
        >
          {t('nav.manageData')}
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
