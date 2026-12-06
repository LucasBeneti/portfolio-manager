import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useUserInformation } from '@/context/user-information';
import { useDialogContext } from '@/context/dialog';
import { formatCurrency } from '@/i18n/format';
import { useLocaleSync } from '@/i18n/useLocale';
import { useTranslation } from 'react-i18next';
import { TranslatedFormMessage } from '@/components/forms/translated-form-message';

const formSchema = z.object({
  usdBrlQuote: z
    .number({ error: 'validation.quoteRequired' })
    .positive('validation.quotePositive'),
});

export function USDQuoteForm() {
  const { closeDialog } = useDialogContext();
  const { t } = useTranslation();
  const { usdBrlQuote, handleSetUSDBRLQuote } = useUserInformation();
  // Re-renders on locale change so the mask re-formats — the display value
  // is derived from the form state, no local state or effects needed.
  useLocaleSync();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      usdBrlQuote: usdBrlQuote ?? 0,
    },
  });
  const quote = form.watch('usdBrlQuote');

  function onSubmit(values: z.infer<typeof formSchema>) {
    handleSetUSDBRLQuote(values);
    closeDialog();
  }

  const handleValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/\D/g, '');
    form.setValue('usdBrlQuote', Number(rawValue) / 100, {
      shouldValidate: true,
    });
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className='flex items-end justify-between mt-4'
      >
        <FormField
          control={form.control}
          name='usdBrlQuote'
          render={({ field }) => (
            <FormItem>
              <FormLabel className='text-foreground font-bold'>
                {t('quotes.rateLabel')}
              </FormLabel>
              <FormControl>
                <Input
                  placeholder={t('quotes.ratePlaceholder')}
                  {...field}
                  onChange={handleValueChange}
                  value={quote > 0 ? formatCurrency(quote) : ''}
                  className='text-foreground w-32 max-w-32'
                />
              </FormControl>
              <TranslatedFormMessage />
            </FormItem>
          )}
        />
        <Button type='submit' className='shrink-0'>
          {t('quotes.saveRate')}
        </Button>
      </form>
    </Form>
  );
}
