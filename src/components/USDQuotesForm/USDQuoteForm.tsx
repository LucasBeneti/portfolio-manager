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
import { useEffect, useState } from 'react';
import { useUserInformation } from '@/context/user-information';
import { useDialogContext } from '@/context/dialog';
import { formatCurrency } from '@/i18n/format';
import { useLocale } from '@/i18n/useLocale';
import { useTranslation } from 'react-i18next';
import { TranslatedFormMessage } from '@/components/forms/translated-form-message';

const formSchema = z.object({
  usdBrlQuote: z
    .number({ error: 'validation.quoteRequired' })
    .positive('validation.quotePositive'),
});

export function USDQuoteForm() {
  const { closeDollarQuoteDialog } = useDialogContext();
  const [displayValue, setDisplayValue] = useState('');
  const { t } = useTranslation();
  const { usdBrlQuote, handleSetUSDBRLQuote } = useUserInformation();
  const locale = useLocale();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      usdBrlQuote: usdBrlQuote ?? 0,
    },
  });

  useEffect(() => {
    if (usdBrlQuote) {
      setDisplayValue(formatCurrency(usdBrlQuote));
    }
  }, [usdBrlQuote, locale]);

  function onSubmit(values: z.infer<typeof formSchema>) {
    handleSetUSDBRLQuote(values);
    closeDollarQuoteDialog();
  }

  const handleValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/\D/g, '');
    const numericValue = Number(rawValue) / 100;

    form.setValue('usdBrlQuote', numericValue, { shouldValidate: true });

    setDisplayValue(formatCurrency(numericValue));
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
                  value={displayValue}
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
