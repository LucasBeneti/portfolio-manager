import {
  createRootRoute,
  Link,
  Outlet,
  useLocation,
  type ErrorComponentProps,
} from '@tanstack/react-router';
import { AppProviders } from '@/providers/AppProviders';
import { Toaster } from '@/components/ui/sonner';
import { Button } from '@/components/ui/button';
import { useTranslation } from 'react-i18next';

function RootComponent() {
  const location = useLocation();

  return (
    <AppProviders>
      <div
        key={location.pathname}
        className='animate-in fade-in duration-300 motion-reduce:animate-none'
      >
        <Outlet />
      </div>
      <Toaster position='top-right' />
    </AppProviders>
  );
}

function RootError({ error, reset }: ErrorComponentProps) {
  const { t } = useTranslation();
  const errorMessage = error instanceof Error ? error.message : undefined;
  return (
    <main className='flex min-h-svh w-full flex-col items-center justify-center gap-4 bg-background px-6 py-12 text-center text-foreground'>
      <h1 className='text-2xl font-semibold'>{t('errorPage.title')}</h1>
      <p className='max-w-prose text-muted-foreground'>
        {t('errorPage.description')}
      </p>
      <div className='flex flex-wrap items-center justify-center gap-2'>
        <Button type='button' onClick={reset}>
          {t('errorPage.tryAgain')}
        </Button>
        <Button asChild variant='secondary'>
          <Link to='/'>{t('errorPage.backToHome')}</Link>
        </Button>
      </div>
      {errorMessage ? (
        <details className='mt-2 max-w-prose text-left text-sm text-muted-foreground'>
          <summary className='cursor-pointer'>
            {t('errorPage.technicalDetails')}
          </summary>
          <pre className='mt-2 overflow-x-auto whitespace-pre-wrap rounded-sm border p-3'>
            {errorMessage}
          </pre>
        </details>
      ) : null}
    </main>
  );
}

function RootNotFound() {
  const { t } = useTranslation();
  return (
    <main className='flex min-h-svh w-full flex-col items-center justify-center gap-4 bg-background px-6 py-12 text-center text-foreground'>
      <h1 className='text-2xl font-semibold'>{t('errorPage.notFoundTitle')}</h1>
      <p className='max-w-prose text-muted-foreground'>
        {t('errorPage.notFoundDescription')}
      </p>
      <Button asChild>
        <Link to='/'>{t('errorPage.backToHome')}</Link>
      </Button>
    </main>
  );
}

export const Route = createRootRoute({
  component: RootComponent,
  errorComponent: RootError,
  notFoundComponent: RootNotFound,
});
