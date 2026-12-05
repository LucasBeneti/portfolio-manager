import type * as React from 'react';
import { useFormField } from '@/components/ui/form';
import { cn } from '@/lib/utils';
import { useTranslation } from 'react-i18next';

type TranslatedFormMessageProps = React.ComponentProps<'p'>;

/**
 * Same as shadcn `FormMessage`, but treats a zod error message as an i18n
 * key and renders its translation. Messages that are not keys pass through
 * unchanged (i18next returns unknown keys as-is).
 */
export function TranslatedFormMessage({
  className,
  children,
  ...props
}: TranslatedFormMessageProps) {
  const { t } = useTranslation();
  const { error, formMessageId } = useFormField();
  const body = error ? String(error?.message ?? '') : children;

  if (!body) {
    return null;
  }

  return (
    <p
      data-slot='form-message'
      id={formMessageId}
      className={cn('text-destructive text-sm', className)}
      {...props}
    >
      {typeof body === 'string' ? t(body) : body}
    </p>
  );
}
