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
            <AccordionContent className='flex flex-col gap-4 text-balance text-foreground'>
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
                <Trans i18nKey='about.faq.q4.answer1'>
                  Sim. Todos os dados que você adiciona aqui ficam armazenados
                  apenas no seu navegador, no <code>localStorage</code>. Para
                  atualizar cotações de ações e FIIs, os tickers cadastrados são
                  enviados ao serviço de cotações. Seus valores, notas e metas
                  não saem do seu computador.
                </Trans>
              </p>
              <p>
                <Trans i18nKey='about.faq.q4.answer2'>
                  Se quiser fazer um backup ou migrar para outro dispositivo,
                  use a opção de gerenciar dados no botão <strong>Dados</strong>
                  , no topo da aplicação.
                </Trans>
              </p>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value='item-5'>
            <AccordionTrigger className='font-bold text-foreground'>
              {t('about.faq.q5.title')}
            </AccordionTrigger>
            <AccordionContent className='flex flex-col gap-4 text-balance text-base'>
              <p>
                <Trans i18nKey='about.faq.q5.answer1'>
                  No botão <strong>Dados</strong>, no topo da aplicação, há a
                  opção de gerenciar seus dados. Por lá você pode exportar um
                  arquivo com todas as informações da sua carteira e, em outro
                  dispositivo, importar esse mesmo arquivo.
                </Trans>
              </p>
              <p>{t('about.faq.q5.answer2')}</p>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>
    </ContentLayout>
  );
}
