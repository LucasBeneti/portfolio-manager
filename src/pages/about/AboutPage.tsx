import { Suspense } from 'react';
import { ContentLayout } from '@/components/Layout/content/ContentLayout';
import { useLocale } from '@/i18n/useLocale';
import {
  MarkdownContent,
  MarkdownSkeleton,
} from '@/features/content/markdown-content';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Trans, useTranslation } from 'react-i18next';

export function AboutPage() {
  const locale = useLocale();
  const { t } = useTranslation();
  const filepath =
    locale === 'pt-BR'
      ? '/about-page-content.pt-BR.md'
      : '/about-page-content.md';
  return (
    <ContentLayout>
      <section className='w-full max-w-prose self-center story-markdown-content'>
        <Suspense fallback={<MarkdownSkeleton />}>
          <MarkdownContent filepath={filepath} />
        </Suspense>
      </section>

      <section className='w-full max-w-prose mt-12'>
        <h3 className='text-2xl font-bold text-foreground'>
          {t('about.faqTitle')}
        </h3>
        <Accordion
          type='single'
          collapsible
          className='w-full'
          defaultValue='item-1'
        >
          <AccordionItem value='item-1'>
            <AccordionTrigger className='font-bold text-foreground'>
              {t('about.faq.q1.title')}
            </AccordionTrigger>
            <AccordionContent className='flex flex-col gap-4 text-balance text-base'>
              <p>{t('about.faq.q1.answer')}</p>
              <ul className='list-disc pl-5 flex flex-col gap-2'>
                <li>
                  <a
                    href='https://en.wikipedia.org/wiki/Value_investing'
                    target='_blank'
                    rel='noreferrer'
                    className='underline'
                  >
                    {t('about.faq.q1.valueLink')}
                  </a>
                </li>
                <li>
                  <a
                    href='https://en.wikipedia.org/wiki/Buy_and_hold'
                    target='_blank'
                    rel='noreferrer'
                    className='underline'
                  >
                    {t('about.faq.q1.buyHoldLink')}
                  </a>
                </li>
              </ul>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value='item-2'>
            <AccordionTrigger className='font-bold text-foreground'>
              {t('about.faq.q2.title')}
            </AccordionTrigger>
            <AccordionContent className='flex flex-col gap-4 text-balance text-base'>
              <p>{t('about.faq.q2.answer1')}</p>
              <p>{t('about.faq.q2.answer2')}</p>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value='item-3'>
            <AccordionTrigger className='font-bold text-foreground'>
              {t('about.faq.q3.title')}
            </AccordionTrigger>
            <AccordionContent className='flex flex-col gap-4 text-balance text-base'>
              <p>{t('about.faq.q3.answer1')}</p>
              <p>{t('about.faq.q3.answer2')}</p>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value='item-4'>
            <AccordionTrigger className='font-bold text-foreground'>
              {t('about.faq.q4.title')}
            </AccordionTrigger>
            <AccordionContent className='flex flex-col gap-4 text-balance text-base'>
              <p>
                <Trans
                  i18nKey='about.faq.q4.answer1'
                  components={[<code key='0'>localStorage</code>]}
                />
              </p>
              <p>{t('about.faq.q4.answer2')}</p>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value='item-5'>
            <AccordionTrigger className='font-bold text-foreground'>
              {t('about.faq.q5.title')}
            </AccordionTrigger>
            <AccordionContent className='flex flex-col gap-4 text-balance text-base'>
              <p>
                <Trans
                  i18nKey='about.faq.q5.answer1'
                  components={[
                    <strong key='0'>Data</strong>,
                    <strong key='1'>Manage data</strong>,
                  ]}
                />
              </p>
              <p>{t('about.faq.q5.answer2')}</p>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>
    </ContentLayout>
  );
}
