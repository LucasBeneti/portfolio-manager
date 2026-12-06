import * as React from 'react';
import { Link } from '@tanstack/react-router';
import { Menu, DollarSign, Database } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useDialogContext } from '@/context/dialog';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { ThemeToggle } from '@/components/theme-toggle/theme-toggle';
import { LanguageToggle } from '@/components/language-toggle/language-toggle';
import { useIsMobile } from '@/hooks/use-mobile';
import { useTranslation } from 'react-i18next';

function NavLinks({
  mobile,
  onNavigate,
}: {
  mobile?: boolean;
  onNavigate?: () => void;
}) {
  const { t } = useTranslation();
  const navLinks = [
    { to: '/', label: t('nav.home') },
    { to: '/portfolio', label: t('nav.portfolio') },
    { to: '/about', label: t('nav.about') },
  ];

  return (
    <nav className={mobile ? 'flex flex-col gap-2' : 'flex items-center gap-6'}>
      {navLinks.map((link) => (
        <Link
          key={link.to}
          to={link.to}
          onClick={() => onNavigate?.()}
          className='text-sm font-medium text-foreground/70 hover:text-foreground transition-colors [&.active]:text-foreground [&.active]:font-bold'
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}

export function AppNav() {
  const isMobile = useIsMobile();
  const { t } = useTranslation();
  const { openDialog } = useDialogContext();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const closeMobileMenu = React.useCallback(() => setMobileMenuOpen(false), []);

  return (
    <header className='sticky top-0 z-40 w-full border-b-2 bg-background'>
      <div className='flex h-14 items-center justify-between px-4 md:px-6'>
        <div className='flex items-center gap-6'>
          <Link to='/' className='text-base font-bold text-foreground'>
            Portfolio Manager
          </Link>
          {!isMobile && <NavLinks />}
        </div>

        <div className='flex items-center gap-2'>
          <LanguageToggle />
          <ThemeToggle />
          {!isMobile && (
            <>
              <Button
                variant='outline'
                size='sm'
                onClick={() => openDialog({ type: 'dollar-quote' })}
              >
                <DollarSign className='size-4' />
                {t('nav.quote')}
              </Button>
              <Button
                variant='outline'
                size='sm'
                onClick={() => openDialog({ type: 'manage-data' })}
              >
                <Database className='size-4' />
                {t('nav.data')}
              </Button>
            </>
          )}

          {isMobile && (
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant='ghost'
                  size='icon'
                  aria-label={t('nav.openMenu')}
                >
                  <Menu className='size-5' />
                </Button>
              </SheetTrigger>
              <SheetContent side='left' className='w-64 px-4 pb-6'>
                <SheetHeader>
                  <SheetTitle className='text-left'>
                    Portfolio Manager
                  </SheetTitle>
                </SheetHeader>
                <div className='flex flex-1 flex-col'>
                  <NavLinks mobile onNavigate={closeMobileMenu} />
                  <div className='flex items-center gap-2 pt-4'>
                    <LanguageToggle />
                  </div>
                  <div className='mt-auto flex flex-col gap-2 border-t-2 pt-4'>
                    <Button
                      variant='outline'
                      size='sm'
                      onClick={() => openDialog({ type: 'dollar-quote' })}
                      className='justify-start'
                    >
                      <DollarSign className='size-4' />
                      {t('nav.dollarQuote')}
                    </Button>
                    <Button
                      variant='outline'
                      size='sm'
                      onClick={() => openDialog({ type: 'manage-data' })}
                      className='justify-start'
                    >
                      <Database className='size-4' />
                      {t('nav.manageData')}
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          )}
        </div>
      </div>
    </header>
  );
}
