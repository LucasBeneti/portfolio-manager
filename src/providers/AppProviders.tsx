import type { PropsWithChildren } from 'react';
import { ThemeProvider } from 'next-themes';
import { LayoutWrapper } from '@/components/Layout';
import { UserInformationProvider } from '@/context/user-information';
import { DialogProvider } from '@/context/dialog';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { I18nProvider } from '@/i18n/I18nProvider';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      gcTime: 1000 * 60 * 60 * 24, // 24 hours
    },
  },
});

export function AppProviders({ children }: PropsWithChildren) {
  return (
    <I18nProvider>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider
          attribute='class'
          defaultTheme='system'
          enableSystem
          disableTransitionOnChange
        >
          <UserInformationProvider>
            <DialogProvider>
              <LayoutWrapper>{children}</LayoutWrapper>
            </DialogProvider>
          </UserInformationProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </I18nProvider>
  );
}
