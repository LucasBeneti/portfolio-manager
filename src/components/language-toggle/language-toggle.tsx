import { Languages } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { changeLocale, DEFAULT_LOCALE, type SupportedLocale } from '@/i18n';

// Labels shown in their own language (endonyms) — not translated.
const LOCALE_OPTIONS: Array<{
  value: SupportedLocale;
  shortLabel: string;
  label: string;
}> = [
  { value: 'en-US', shortLabel: 'EN', label: 'English' },
  { value: 'pt-BR', shortLabel: 'PT', label: 'Português' },
];

export function LanguageToggle() {
  const { t, i18n } = useTranslation();
  const activeLocale =
    (i18n.resolvedLanguage as SupportedLocale) ?? DEFAULT_LOCALE;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant='ghost' size='sm' aria-label={t('nav.language')}>
          <Languages className='size-4' />
          {activeLocale === 'en-US' ? 'EN' : 'PT'}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align='end'>
        {LOCALE_OPTIONS.map((option) => (
          <DropdownMenuItem
            key={option.value}
            className={
              option.value === activeLocale
                ? 'bg-accent font-medium text-accent-foreground'
                : ''
            }
            onClick={() => changeLocale(option.value)}
          >
            {option.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
