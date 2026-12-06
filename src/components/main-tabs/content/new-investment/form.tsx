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
import { formatCurrency } from '@/i18n/format';
import { useLocale } from '@/i18n/useLocale';
import { useTranslation } from 'react-i18next';
import { TranslatedFormMessage } from '@/components/forms/translated-form-message';

const formSchema = z.object({
  amount: z.number().positive('validation.amountPositive'),
});

export function NewInvestimentForm() {
  const [displayValue, setDisplayValue] = useState('');
  const { handleAddUserSuggestions } = useUserInformation();
  const { t } = useTranslation();
  const locale = useLocale();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      amount: 0,
    },
  });

  useEffect(() => {
    const currentAmount = form.getValues('amount');
    if (currentAmount > 0) {
      setDisplayValue(formatCurrency(currentAmount));
    }
  }, [locale, form]);

  const handleValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/\D/g, ''); // Remove non-digit characters
    const numericValue = Number(rawValue) / 100;

    form.setValue('amount', numericValue, { shouldValidate: true });

    setDisplayValue(formatCurrency(numericValue));
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleAddUserSuggestions)}
        className='flex gap-4 items-end  mt-4 w-full'
      >
        <FormField
          control={form.control}
          name='amount'
          render={({ field }) => (
            <FormItem>
              <FormLabel className='text-foreground font-bold'>
                {t('newInvestment.amountLabel')}
              </FormLabel>
              <FormControl>
                <Input
                  placeholder={t('newInvestment.amountPlaceholder')}
                  {...field}
                  onChange={handleValueChange}
                  value={displayValue}
                  className='text-foreground max-w-32'
                />
              </FormControl>
              <TranslatedFormMessage />
            </FormItem>
          )}
        />
        <Button type='submit' className='w-32'>
          {t('newInvestment.calculate')}
        </Button>
      </form>
    </Form>
  );
}
