import { useForm, Controller } from 'react-hook-form';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { CATEGORY_BADGE_COLOR } from '@/constants/category';
import type { Category } from '@/interfaces/assets';
import { useEffect } from 'react';
import { useUserInformation } from '@/context/user-information';
import { formatUserObjectivesToSlider } from '@/utils/data';
import type { UserObjectives } from '@/interfaces/objectives';
import { useTranslation } from 'react-i18next';
import { useCategoryLabels } from '@/i18n/category-labels';

type SubmitData = {
  'fixed-income-br': Array<number>;
  'fixed-income-us': Array<number>;
  'stocks-br': Array<number>;
  'stocks-us': Array<number>;
  fii: Array<number>;
  crypto: Array<number>;
};

export function ObjectivesForm() {
  const { handleAddUserObjectives, objectives } = useUserInformation();
  const { t } = useTranslation();
  const categoryLabels = useCategoryLabels();
  const { control, handleSubmit, watch, reset } = useForm({
    defaultValues: {
      'fixed-income-br': [0],
      'fixed-income-us': [0],
      'stocks-br': [0],
      'stocks-us': [0],
      fii: [0],
      crypto: [0],
    },
  });

  useEffect(() => {
    if (objectives) {
      const formattedValues = formatUserObjectivesToSlider(objectives);
      reset(formattedValues);
    }
  }, [objectives, reset]);

  function onSubmit(data: SubmitData) {
    if (!isTotalAllocationInvalid) {
      const mappedAllocation = Object.entries(data).reduce((acc, curr) => {
        const key = curr[0];
        const value = curr[1];
        return {
          ...acc,
          [key]: value[0],
        };
      }, {} as UserObjectives);

      handleAddUserObjectives(mappedAllocation);
    }
  }

  const watchedValues = watch();

  // Cheap derived value — recomputed per render on purpose: memoizing on
  // `watchedValues` (a new object every render) would never hit.
  const totalAllocation = Object.values(watchedValues).reduce(
    (acc, curr) => acc + curr[0],
    0,
  );

  const isTotalAllocationInvalid = totalAllocation > 100;
  const isTotalAllocationLessThan100 = totalAllocation < 100;
  function handleResetObjectives() {
    if (objectives) {
      reset(formatUserObjectivesToSlider(objectives));
    } else {
      reset();
    }
  }

  return (
    <section className='flex flex-col gap-4 mb-12'>
      <h2 className='text-foreground text-2xl font-semibold'>
        {t('objectives.heading')}
      </h2>
      <p className='text-muted-foreground'>{t('objectives.description')}</p>

      <section className='flex gap-6'>
        <p className='self-center font-mono text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground'>
          {t('objectives.totalLabel')}
        </p>
        <p
          className={`font-mono text-xl font-semibold ${
            isTotalAllocationInvalid
              ? 'text-destructive dark:text-red-400'
              : 'text-foreground'
          }`}
        >
          {totalAllocation}%
        </p>
        {isTotalAllocationInvalid && (
          <p className='font-medium text-destructive dark:text-red-400'>
            {t('objectives.mustBe100')}
          </p>
        )}
        {isTotalAllocationLessThan100 && (
          <p className='font-medium text-amber-800 dark:text-amber-300'>
            {t('objectives.remaining', { remaining: 100 - totalAllocation })}
          </p>
        )}
      </section>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className='flex flex-col gap-5 md:gap-4'
      >
        {Object.entries(CATEGORY_BADGE_COLOR).map((el, index) => {
          const [key] = el;
          const categoryLabel = categoryLabels[key as Category];
          return (
            <div
              className='text-foreground w-full flex flex-col gap-4 md:flex-row md:justify-between'
              key={`${key}_${index}`}
            >
              <Label htmlFor={key} className='text-lg font-semibold'>
                {categoryLabel}: {watchedValues[key as Category][0]}%
              </Label>
              <Controller
                name={key as Category}
                control={control}
                render={({ field }) => (
                  <Slider
                    id={key}
                    aria-label={categoryLabel}
                    aria-valuetext={`${field.value[0]}%`}
                    min={0}
                    max={100}
                    step={1}
                    value={field.value}
                    onValueChange={field.onChange}
                    className='flex-1 min-w-0'
                  />
                )}
              />
            </div>
          );
        })}

        <section className='flex gap-4 items-center w-full justify-between md:justify-end mt-6'>
          <Button onClick={handleResetObjectives} variant='secondary'>
            {t('common.cancel')}
          </Button>
          <Button
            type='submit'
            disabled={isTotalAllocationInvalid || isTotalAllocationLessThan100}
          >
            {t('objectives.confirm')}
          </Button>
        </section>
      </form>
    </section>
  );
}
