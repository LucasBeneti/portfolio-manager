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
  return (
    <main className='flex min-h-svh w-full flex-col items-center justify-center gap-4 bg-background px-6 py-12 text-center text-foreground'>
      <h1 className='text-2xl font-black'>Algo deu errado</h1>
      <p className='max-w-prose text-muted-foreground'>
        A página não conseguiu carregar. Seus dados continuam salvos no
        navegador.
      </p>
      <div className='flex flex-wrap items-center justify-center gap-2'>
        <Button type='button' onClick={reset}>
          Tentar de novo
        </Button>
        <Button asChild variant='secondary'>
          <Link to='/'>Voltar para o início</Link>
        </Button>
      </div>
      {error?.message ? (
        <details className='mt-2 max-w-prose text-left text-sm text-muted-foreground'>
          <summary className='cursor-pointer'>Detalhes técnicos</summary>
          <pre className='mt-2 overflow-x-auto whitespace-pre-wrap rounded-sm border p-3'>
            {error.message}
          </pre>
        </details>
      ) : null}
    </main>
  );
}

function RootNotFound() {
  return (
    <main className='flex min-h-svh w-full flex-col items-center justify-center gap-4 bg-background px-6 py-12 text-center text-foreground'>
      <h1 className='text-2xl font-black'>Página não encontrada</h1>
      <p className='max-w-prose text-muted-foreground'>
        O endereço que você tentou abrir não existe.
      </p>
      <Button asChild>
        <Link to='/'>Voltar para o início</Link>
      </Button>
    </main>
  );
}

export const Route = createRootRoute({
  component: RootComponent,
  errorComponent: RootError,
  notFoundComponent: RootNotFound,
});
