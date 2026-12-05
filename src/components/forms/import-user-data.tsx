import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Upload, Download, File, X } from 'lucide-react';
import { exportUserData } from '@/utils/export-data/export-user-data';
import { toast } from 'sonner';
import { useDialogContext } from '@/context/dialog';
import { useUserInformation } from '@/context/user-information';
import { LOCAL_STORAGE_PREFIX } from '@/contants/user-data';
import { useTranslation } from 'react-i18next';
import { TranslatedFormMessage } from './translated-form-message';

const fileSchema = z.object({
  file: z
    .instanceof(FileList)
    .refine((files) => files?.length > 0, 'validation.selectFile')
    .refine(
      (files) => files?.[0]?.size <= 5 * 1024 * 1024, // 5MB limit
      'validation.fileMaxSize',
    )
    .refine((files) => {
      const file = files?.[0];
      return (
        file?.type === 'application/json' ||
        file?.name.toLowerCase().endsWith('.json')
      );
    }, 'validation.fileType'),
});

type FileFormData = z.infer<typeof fileSchema>;

const EXPECTED_STORAGE_KEYS = [
  `${LOCAL_STORAGE_PREFIX}userAssets`,
  `${LOCAL_STORAGE_PREFIX}userObjectives`,
  `${LOCAL_STORAGE_PREFIX}userSuggestions`,
  `${LOCAL_STORAGE_PREFIX}investmentSuggestion`,
] as const;

function isExpectedStorageKey(
  key: string,
): key is (typeof EXPECTED_STORAGE_KEYS)[number] {
  return (EXPECTED_STORAGE_KEYS as readonly string[]).includes(key);
}

export function ImportExportUserDataForm() {
  const [selectedFile, setSelectedFile] = React.useState<File | null>(null);
  const [isUploading, setIsUploading] = React.useState(false);
  const { t } = useTranslation();
  const { closeExportUserDataDialog } = useDialogContext();
  const { reloadFromStorage } = useUserInformation();
  function handleOpenExportDataDialog() {
    exportUserData();
    closeExportUserDataDialog();
  }

  const form = useForm<FileFormData>({
    resolver: zodResolver(fileSchema),
  });

  const fileRef = form.register('file');
  const onSubmit = async (data: FileFormData) => {
    setIsUploading(true);

    try {
      const file = data.file[0];
      const fileContent = await file.text();
      const parsed: unknown = JSON.parse(fileContent);

      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        throw new Error(t('validation.fileNotJsonObject'));
      }

      const entries = Object.entries(parsed).filter(([key]) =>
        isExpectedStorageKey(key),
      );

      if (entries.length === 0) {
        throw new Error(t('validation.fileNoPortfolioData'));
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
        localStorage.setItem(key, rawValue);
      });

      reloadFromStorage();
      form.reset();
      setSelectedFile(null);
      closeExportUserDataDialog();
      toast.success(t('importExport.success'));
    } catch (error) {
      console.error('Falha ao importar o arquivo.', error);
      toast.error(
        error instanceof SyntaxError
          ? t('validation.fileInvalidJson')
          : error instanceof Error
            ? error.message
            : t('validation.importFailed'),
      );
    } finally {
      setIsUploading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      setSelectedFile(files[0]);
      form.trigger('file');
    } else {
      setSelectedFile(null);
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    const fileInput = document.getElementById(
      'file-upload',
    ) as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }
    form.resetField('file');
    form.clearErrors('file');
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-6'>
        <FormField
          control={form.control}
          name='file'
          render={() => (
            <FormItem>
              <FormLabel className='text-sm font-medium text-foreground'>
                {t('importExport.chooseFile')}
              </FormLabel>
              <FormControl>
                <div className='space-y-4'>
                  <div className='relative'>
                    <Input
                      type='file'
                      className='hidden'
                      id='file-upload'
                      {...fileRef}
                      onChange={(e) => {
                        fileRef.onChange(e);
                        handleFileChange(e);
                      }}
                      accept='.json,application/json'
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
                        <File className='w-5 h-5 text-primary' />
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
                </div>
              </FormControl>
              <FormDescription className='text-xs text-muted-foreground'>
                {t('importExport.replacesData')}
              </FormDescription>
              <TranslatedFormMessage className='text-sm text-destructive' />
            </FormItem>
          )}
        />

        <section className='flex flex-col gap-4'>
          <Button
            type='submit'
            disabled={!form.formState.isValid || isUploading || !selectedFile}
            className='w-full'
          >
            {isUploading ? (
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
    </Form>
  );
}
