import { Suspense } from 'react';
import { ContentLayout } from '@/components/Layout/content/ContentLayout';
import { PWAInstallBanner } from '@/components/pwa-install-banner';
import { useLocale } from '@/i18n/useLocale';
import {
  MarkdownContent,
  MarkdownSkeleton,
} from '@/features/content/markdown-content';

export function HomePage() {
  const locale = useLocale();
  const filepath =
    locale === 'pt-BR'
      ? '/home-page-content.pt-BR.md'
      : '/home-page-content.md';

  return (
    <ContentLayout>
      <section className='w-full max-w-prose self-center story-markdown-content'>
        <PWAInstallBanner />
        <Suspense fallback={<MarkdownSkeleton />}>
          <MarkdownContent filepath={filepath} />
        </Suspense>
      </section>
    </ContentLayout>
  );
}
