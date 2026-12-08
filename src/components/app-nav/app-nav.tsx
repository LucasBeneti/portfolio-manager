import * as React from 'react';
import { Link } from '@tanstack/react-router';
import { Menu, Database } from 'lucide-react';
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
import { FxReadout } from '@/components/fx-readout/fx-readout';
import { useIsMobile } from '@/hooks/use-mobile';
import { useTranslation } from 'react-i18next';

const navLinkClass =
  'rounded-pill px-3 py-1.5 text-sm font-medium text-foreground/70 transition-colors hover:bg-accent/70 hover:text-foreground [&.active]:bg-accent [&.active]:text-accent-foreground';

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
    <nav className={mobile ? 'flex flex-col gap-1' : 'flex items-center gap-1'}>
      {navLinks.map((link) => (
        <Link
          key={link.to}
          to={link.to}
          onClick={() => onNavigate?.()}
          className={navLinkClass}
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
    <header className='sticky top-0 z-40 w-full'>
      <div className='mx-auto flex h-14 w-full max-w-[var(--shell-max)] items-center justify-between gap-2 rounded-b-xl border-x border-b border-t-0 border-border glass-surface px-4 md:h-12 md:px-8'>
        <div className='flex items-center gap-4 md:gap-6'>
          <Link
            to='/'
            className='text-base font-semibold tracking-tight text-foreground'
          >
            Portfolio Manager
          </Link>
          {!isMobile && <NavLinks />}
        </div>

        <div className='flex items-center gap-1.5'>
          {!isMobile && <FxReadout />}
          <LanguageToggle />
          <ThemeToggle />
          {!isMobile && (
            <Button
              variant='outline'
              size='sm'
              onClick={() => openDialog({ type: 'manage-data' })}
            >
              <Database className='size-4' />
              {t('nav.data')}
            </Button>
          )}

          {isMobile && (
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant='ghost'
                  size='icon'
                  aria-label={t('nav.openMenu')}
                  className='size-8'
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
                  <div className='mt-auto flex flex-col'>
                    <div className='pb-2'>
                      <LanguageToggle />
                    </div>
                    <div className='flex flex-col gap-2 border-t pt-4'>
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
                </div>
              </SheetContent>
            </Sheet>
          )}
        </div>
      </div>
    </header>
  );
}
