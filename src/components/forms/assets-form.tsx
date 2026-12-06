import * as React from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { DialogClose, DialogFooter } from '../ui/dialog';
import { CategorySelect } from './category-select/category-select';
import { TranslatedFormMessage } from './translated-form-message';
import { useUserInformation } from '@/context/user-information';
import type { Asset } from '@/interfaces/assets';
import { useDialogContext } from '@/context/dialog';
import { categorySchema } from '@/schema/assets';
import type { Category } from '@/interfaces/assets';
import { useTranslation } from 'react-i18next';

const formSchema = z.object({
  id: z.string(),
  category: categorySchema,
  name: z
    .string()
    .min(2, 'validation.nameMinLength')
    .max(40, 'validation.nameMaxLength'),
  quantity: z
    .number({ error: 'validation.quantityRequired' })
    .min(0, 'validation.quantityNonNegative'),
  currentValue: z
    .number({ error: 'validation.valueRequired' })
    .min(0, 'validation.valueNonNegative'),
  grade: z
    .number({ error: 'validation.gradeRequired' })
    .min(0, 'validation.gradeMin')
    .max(10, 'validation.gradeMax'),
});

type FormType = z.infer<typeof formSchema>;

const FIXED_INCOME_CATEGORIES: Category[] = [
  'fixed-income-br',
  'fixed-income-us',
];

type NumericInputProps = {
  value: number | undefined;
  onChange: (value: number | undefined) => void;
} & Omit<React.ComponentProps<typeof Input>, 'type' | 'value' | 'onChange'>;

/**
 * Deliberate controlled-mask exception (P6): the local text state is required
 * to hold in-progress input like "3," or "38." that cannot be derived from a
 * number. Unlike the aporte/rate masks (digit-stripping parsers), this input
 * accepts comma decimals, so the raw text cannot be reconstructed from the
 * parsed value.
 */
function NumericInput({ value, onChange, ...props }: NumericInputProps) {
  const [text, setText] = React.useState(
    value === undefined ? '' : String(value),
  );
  const isFocused = React.useRef(false);

  React.useEffect(() => {
    if (!isFocused.current) {
      setText(value === undefined ? '' : String(value));
    }
  }, [value]);

  return (
    <Input
      {...props}
      type='text'
      inputMode='decimal'
      value={text}
      onFocus={(event) => {
        isFocused.current = true;
        event.currentTarget.select();
        props.onFocus?.(event);
      }}
      onBlur={(event) => {
        isFocused.current = false;
        setText(value === undefined ? '' : String(value));
        props.onBlur?.(event);
      }}
      onChange={(event) => {
        const next = event.target.value;
        setText(next);

        if (next.trim() === '') {
          onChange(undefined);
          return;
        }

        const parsed = Number(next.replace(',', '.'));
        onChange(Number.isNaN(parsed) ? undefined : parsed);
      }}
    />
  );
}

type AssetsFormProps = {
  initialData?: FormType;
  isEdit?: boolean;
};

export function AssetsForm(props: AssetsFormProps) {
  const { initialData, isEdit = false } = props;
  const { t } = useTranslation();
  const form = useForm<FormType>({
    resolver: zodResolver(formSchema),
    defaultValues: getInitialValues(),
  });
  const { handleAddUserAsset, handleEditUserAsset } = useUserInformation();
  const { closeDialog } = useDialogContext();

  function getInitialValues() {
    return initialData
      ? initialData
      : {
          id: '',
          category: 'fixed-income-br' as Category,
          name: '',
          quantity: 0,
          currentValue: 0,
          grade: 0,
        };
  }
  function onSubmit(values: Partial<FormType>) {
    try {
      if (FIXED_INCOME_CATEGORIES.includes(form.getValues('category'))) {
        values.quantity = 1;
      }

      if (isEdit) {
        handleEditUserAsset(values as Asset);
      } else {
        const newAssetData = {
          ...values,
          id: crypto.randomUUID(),
        };
        handleAddUserAsset(newAssetData as Asset);
      }
      closeDialog();
    } catch (error) {
      console.error(
        'Something wen wrong while tryign to submit the form.',
        error,
      );
    }
  }

  const disableQuantityField = FIXED_INCOME_CATEGORIES.includes(
    form.watch('category'),
  );

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-2'>
        <section className='flex flex-col gap-4'>
          <section className='flex gap-4'>
            <FormField
              control={form.control}
              name='category'
              render={({ field }) => (
                <FormItem className=''>
                  <FormLabel className='text-foreground'>
                    {t('assetsForm.category')}
                  </FormLabel>
                  <FormControl>
                    <CategorySelect field={field} {...field} />
                  </FormControl>
                  <TranslatedFormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name='name'
              render={({ field }) => (
                <FormItem className='text-foreground'>
                  <FormLabel>{t('assetsForm.name')}</FormLabel>
                  <FormControl>
                    <Input
                      placeholder={t('assetsForm.namePlaceholder')}
                      maxLength={40}
                      {...field}
                    />
                  </FormControl>
                  <TranslatedFormMessage />
                </FormItem>
              )}
            />
          </section>
          <section className='flex gap-4'>
            <FormField
              control={form.control}
              name='currentValue'
              render={({ field }) => (
                <FormItem className='text-foreground'>
                  <FormLabel className='whitespace-nowrap'>
                    {t('assetsForm.currentValue')}
                  </FormLabel>
                  <FormControl>
                    <NumericInput
                      value={field.value}
                      onChange={field.onChange}
                    />
                  </FormControl>
                  <TranslatedFormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name='grade'
              render={({ field }) => (
                <FormItem className='text-foreground'>
                  <FormLabel className='whitespace-nowrap'>
                    {t('assetsForm.grade')}
                  </FormLabel>
                  <FormControl>
                    <NumericInput
                      value={field.value}
                      onChange={field.onChange}
                    />
                  </FormControl>
                  <TranslatedFormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name='quantity'
              render={({ field }) => (
                <FormItem className='text-foreground'>
                  <FormLabel className='whitespace-nowrap'>
                    {t('assetsForm.quantity')}
                  </FormLabel>
                  <FormControl>
                    <NumericInput
                      value={disableQuantityField ? 1 : field.value}
                      onChange={field.onChange}
                      disabled={disableQuantityField}
                    />
                  </FormControl>
                  <TranslatedFormMessage />
                </FormItem>
              )}
            />
          </section>
        </section>
        <DialogFooter className='sm:justify-between mt-4'>
          <DialogClose asChild>
            <Button type='button' variant='secondary'>
              {t('common.cancel')}
            </Button>
          </DialogClose>
          <Button type='submit'>{t('assetsForm.save')}</Button>
        </DialogFooter>
      </form>
    </Form>
  );
}
