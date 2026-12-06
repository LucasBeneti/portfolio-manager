import React from 'react';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Upload, Download, File as FileIcon, X } from 'lucide-react';
import { exportUserData } from '@/utils/export-data/export-user-data';
import { toast } from 'sonner';
import { useDialogContext } from '@/context/dialog';
import { useUserInformation } from '@/context/user-information';
import { EXPORTABLE_KEYS, writeRaw } from '@/lib/storage';
import { useTranslation } from 'react-i18next';

const importSchema = z
  .instanceof(File)
  .refine(
    (file) => file.size <= 5 * 1024 * 1024, // 5MB limit
    'validation.fileMaxSize',
  )
  .refine(
    (file) =>
      file.type === 'application/json' ||
      file.name.toLowerCase().endsWith('.json'),
    'validation.fileType',
  );

const EXPECTED_STORAGE_KEYS = EXPORTABLE_KEYS;

function isExpectedStorageKey(
  key: string,
): key is (typeof EXPECTED_STORAGE_KEYS)[number] {
  return (EXPECTED_STORAGE_KEYS as readonly string[]).includes(key);
}

type ImportOutcome =
  | { status: 'ok' }
  | { status: 'error'; messageKey: string; notify: boolean };

type ImportState = ImportOutcome | { status: 'idle' };

async function importUserDataFile(file: File): Promise<ImportOutcome> {
  const validated = importSchema.safeParse(file);
  if (!validated.success) {
    return {
      status: 'error',
      messageKey:
        validated.error.issues[0]?.message ?? 'validation.importFailed',
      notify: false,
    };
  }

  try {
    const fileContent = await file.text();
    const parsed: unknown = JSON.parse(fileContent);

    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return {
        status: 'error',
        messageKey: 'validation.fileNotJsonObject',
        notify: true,
      };
    }

    const entries = Object.entries(parsed).filter(([key]) =>
      isExpectedStorageKey(key),
    );

    if (entries.length === 0) {
      return {
        status: 'error',
        messageKey: 'validation.fileNoPortfolioData',
        notify: true,
      };
    }

    const normalizedEntries = entries.map(([key, value]) => {
      const rawValue =
        typeof value === 'string' ? value : JSON.stringify(value);

      if (rawValue !== '') {
        JSON.parse(rawValue);
      }

      return [key, rawValue] as const;
    });

    normalizedEntries.forEach(([key, rawValue]) => {
      writeRaw(key, rawValue);
    });

    return { status: 'ok' };
  } catch (error) {
    console.error('Falha ao importar o arquivo.', error);
    return {
      status: 'error',
      messageKey:
        error instanceof SyntaxError
          ? 'validation.fileInvalidJson'
          : 'validation.importFailed',
      notify: true,
    };
  }
}

export function ImportExportUserDataForm() {
  const [selectedFile, setSelectedFile] = React.useState<File | null>(null);
  const { t } = useTranslation();
  const { closeDialog } = useDialogContext();
  const { reloadFromStorage } = useUserInformation();

  const [state, formAction, isPending] = React.useActionState(
    async (
      _previous: ImportState,
      formData: FormData,
    ): Promise<ImportState> => {
      const file = formData.get('file');
      if (!(file instanceof File)) {
        return {
          status: 'error',
          messageKey: 'validation.selectFile',
          notify: false,
        };
      }

      const outcome = await importUserDataFile(file);

      if (outcome.status === 'ok') {
        reloadFromStorage();
        setSelectedFile(null);
        closeDialog();
        toast.success(t('importExport.success'));
      } else if (outcome.notify) {
        toast.error(t(outcome.messageKey));
      }

      return outcome;
    },
    { status: 'idle' },
  );

  function handleOpenExportDataDialog() {
    exportUserData();
    closeDialog();
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    setSelectedFile(files && files.length > 0 ? files[0] : null);
  };

  const removeFile = () => {
    setSelectedFile(null);
    const fileInput = document.getElementById(
      'file-upload',
    ) as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <form action={formAction} className='space-y-6'>
      <div className='grid gap-2'>
        <span className='text-sm font-medium text-foreground'>
          {t('importExport.chooseFile')}
        </span>
        <div className='space-y-4'>
          <div className='relative'>
            <Input
              type='file'
              className='hidden'
              id='file-upload'
              name='file'
              accept='.json,application/json'
              onChange={handleFileChange}
            />
            <label
              htmlFor='file-upload'
              className='flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-border rounded-lg cursor-pointer hover:border-foreground/40 hover:bg-accent/50 transition-colors'
            >
              <Upload className='w-8 h-8 text-muted-foreground mb-2' />
              <span className='text-sm text-foreground'>
                {t('importExport.clickToSelect')}
              </span>
              <span className='text-xs text-muted-foreground mt-1'>
                {t('importExport.maxSizeHint')}
              </span>
            </label>
          </div>

          {selectedFile && (
            <div className='flex items-center justify-between p-3 bg-muted/50 rounded-lg border border-border'>
              <div className='flex items-center space-x-3'>
                <FileIcon className='w-5 h-5 text-primary' />
                <div className='flex-1 min-w-0'>
                  <p className='text-sm font-medium text-foreground truncate'>
                    {selectedFile.name}
                  </p>
                  <p className='text-xs text-muted-foreground'>
                    {formatFileSize(selectedFile.size)}
                  </p>
                </div>
              </div>
              <Button
                type='button'
                variant='ghost'
                size='sm'
                onClick={removeFile}
                className='text-muted-foreground hover:text-destructive'
              >
                <X className='w-4 h-4' />
              </Button>
            </div>
          )}

          <p className='text-xs text-muted-foreground'>
            {t('importExport.replacesData')}
          </p>
          {state.status === 'error' && (
            <p className='text-sm text-destructive'>{t(state.messageKey)}</p>
          )}
        </div>
      </div>

      <section className='flex flex-col gap-4'>
        <Button
          type='submit'
          disabled={!selectedFile || isPending}
          className='w-full'
        >
          {isPending ? (
            <>
              <div className='animate-spin rounded-full h-4 w-4 border-b-2 border-primary-foreground mr-2' />
              {t('importExport.importing')}
            </>
          ) : (
            <>
              <Upload className='w-4 h-4 mr-2' />
              {t('importExport.import')}
            </>
          )}
        </Button>
        <p className='text-foreground text-center'>{t('importExport.or')}</p>
        <Button
          type='button'
          variant='secondary'
          className='flex flex-row gap-2'
          onClick={handleOpenExportDataDialog}
        >
          <Download className='w-4 h-4 mr-2' />
          {t('importExport.export')}
        </Button>
      </section>
    </form>
  );
}
