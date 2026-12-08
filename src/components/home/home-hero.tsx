import { Link } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';

import { Button } from '@/components/ui/button';

export function HomeHero() {
  const { t } = useTranslation();

  return (
    <div className='relative isolate w-full max-w-[var(--content-max)]'>
      <div
        aria-hidden='true'
        className='hero-aurora pointer-events-none absolute inset-0 -z-10 rounded-2xl'
      />
      <div className='glass-surface relative flex flex-col items-start gap-4 rounded-2xl px-6 py-9 md:px-10 md:py-12'>
        <p className='font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground'>
          {t('homeHero.eyebrow')}
        </p>
        <h1 className='max-w-2xl text-3xl font-semibold leading-tight tracking-tight md:text-5xl'>
          {t('homeHero.titleBefore')}
          <span className='text-primary'>{t('homeHero.titleHighlight')}</span>
          {t('homeHero.titleAfter')}
        </h1>
        <p className='max-w-xl text-base text-muted-foreground md:text-lg'>
          {t('homeHero.subtitle')}
        </p>
        <Button asChild size='lg' className='mt-2'>
          <Link to='/portfolio'>{t('homeHero.cta')}</Link>
        </Button>
      </div>
    </div>
  );
}
