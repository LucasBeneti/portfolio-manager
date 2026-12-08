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
import { formatCurrency } from '@/i18n/format';
import { useLocaleSync } from '@/i18n/useLocale';
import { useTranslation } from 'react-i18next';
import { TranslatedFormMessage } from '@/components/forms/translated-form-message';

const formSchema = z.object({
  amount: z.number().positive('validation.amountPositive'),
});

export function NewInvestmentForm() {
  const { handleAddUserSuggestions } = useUserInformation();
  const { t } = useTranslation();
  // Re-renders on locale change so the mask re-formats — the display value
  // is derived from the form state, no local state or effects needed.
  useLocaleSync();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      amount: 0,
    },
  });
  const amount = form.watch('amount');

  const handleValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/\D/g, ''); // Remove non-digit characters
    form.setValue('amount', Number(rawValue) / 100, { shouldValidate: true });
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
              <FormLabel className='text-foreground font-semibold'>
                {t('newInvestment.amountLabel')}
              </FormLabel>
              <FormControl>
                <Input
                  placeholder={t('newInvestment.amountPlaceholder')}
                  {...field}
                  onChange={handleValueChange}
                  value={amount > 0 ? formatCurrency(amount) : ''}
                  className='max-w-40 font-mono text-foreground'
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
