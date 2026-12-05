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
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { DialogClose, DialogFooter } from '../ui/dialog';
import { CategorySelect } from './category-select/category-select';
import { useUserInformation } from '@/context/user-information';
import type { Asset } from '@/interfaces/assets';
import { useDialogContext } from '@/context/dialog';
import { categorySchema } from '@/schema/assets';
import type { Category } from '@/interfaces/assets';

const formSchema = z.object({
  id: z.string(),
  category: categorySchema,
  name: z
    .string()
    .min(2, 'O nome deve ter pelo menos 2 caracteres.')
    .max(40, 'O nome deve ter no máximo 40 caracteres.'),
  quantity: z
    .number({ error: 'Informe uma quantidade válida.' })
    .min(0, 'A quantidade não pode ser negativa.'),
  currentValue: z
    .number({ error: 'Informe um valor válido.' })
    .min(0, 'O valor atual não pode ser negativo.'),
  grade: z
    .number({ error: 'Informe uma nota válida.' })
    .min(0, 'A nota mínima é 0.')
    .max(10, 'A nota máxima é 10.'),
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
  const form = useForm<FormType>({
    resolver: zodResolver(formSchema),
    defaultValues: getInitialValues(),
  });
  const { handleAddUserAsset, handleEditUserAsset } = useUserInformation();
  const { closeAssetDialog } = useDialogContext();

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
      closeAssetDialog();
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
                  <FormLabel className='text-foreground'>Categoria</FormLabel>
                  <FormControl>
                    <CategorySelect field={field} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name='name'
              render={({ field }) => (
                <FormItem className='text-foreground'>
                  <FormLabel>Nome</FormLabel>
                  <FormControl>
                    <Input
                      placeholder='CDB CDI% BTG Pactual'
                      maxLength={40}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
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
                  <FormLabel>Valor Atual</FormLabel>
                  <FormControl>
                    <NumericInput
                      value={field.value}
                      onChange={field.onChange}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name='grade'
              render={({ field }) => (
                <FormItem className='text-foreground'>
                  <FormLabel>Nota</FormLabel>
                  <FormControl>
                    <NumericInput
                      value={field.value}
                      onChange={field.onChange}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name='quantity'
              render={({ field }) => (
                <FormItem className='text-foreground'>
                  <FormLabel>Quantidade</FormLabel>
                  <FormControl>
                    <NumericInput
                      value={disableQuantityField ? 1 : field.value}
                      onChange={field.onChange}
                      disabled={disableQuantityField}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </section>
        </section>
        <DialogFooter className='sm:justify-between mt-4'>
          <DialogClose asChild>
            <Button type='button' variant='secondary'>
              Cancelar
            </Button>
          </DialogClose>
          <Button type='submit'>Salvar</Button>
        </DialogFooter>
      </form>
    </Form>
  );
}
