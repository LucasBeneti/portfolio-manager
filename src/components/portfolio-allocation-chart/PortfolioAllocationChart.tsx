import * as React from 'react';
import { ArrowUp, ArrowDown, Check } from 'lucide-react';
import { Label, Pie, PieChart } from 'recharts';

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { useUserInformation } from '@/context/user-information';
import {
  computedUserAssets,
  convertComputedAssetsToChart,
} from '@/utils/assets-computation';
import type { Category } from '@/interfaces';
import { CATEGORY_BADGE_COLOR } from '@/contants/category';
import { formatCurrency } from '@/i18n/format';
import { useLocaleSync } from '@/i18n/useLocale';

export const description = 'A donut chart with text';

const chartConfig = {
  investment: {
    label: 'Categoria',
  },
  'fixed-income-br': {
    label: 'Renda fixa',
    color: 'var(--chart-fixed-income-br)',
  },
  'fixed-income-us': {
    label: 'Renda fixa americana',
    color: 'var(--chart-fixed-income-us)',
  },
  'stocks-br': {
    label: 'Ações Brasileiras',
    color: 'var(--chart-stocks-br)',
  },
  'stocks-us': {
    label: 'Ações Americanas',
    color: 'var(--chart-stocks-us)',
  },
  fii: {
    label: 'Fundos Imobiliários',
    color: 'var(--chart-fii)',
  },
  crypto: {
    label: 'Crypto',
    color: 'var(--chart-crypto)',
  },
} satisfies ChartConfig;

export function PortfolioAllocationChart() {
  const { assets } = useUserInformation();
  const compAssets = computedUserAssets(assets);
  const formattedData = convertComputedAssetsToChart(compAssets);

  const totalInvested = React.useMemo(() => {
    return formattedData.reduce((acc, curr) => acc + curr.amountInvested, 0);
  }, [formattedData]);
  // Re-formats the total when the active locale changes.
  useLocaleSync();
  const formattedTotal = formatCurrency(totalInvested);

  if (totalInvested === 0) {
    return (
      <Card className='flex w-full flex-col xl:w-auto xl:min-w-[300px]'>
        <CardHeader className='items-center pb-0'>
          <CardTitle className='text-2xl text-center'>
            Total investido da carteira
          </CardTitle>
        </CardHeader>
        <CardContent className='flex flex-1 items-center justify-center pb-6'>
          <p className='max-w-[220px] text-center text-sm text-muted-foreground'>
            Nenhum valor investido cadastrado ainda.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className='flex w-full flex-col xl:w-auto xl:min-w-[300px]'>
      <CardHeader className='items-center pb-0'>
        <CardTitle className='text-2xl text-center'>
          Total investido da carteira
        </CardTitle>
        <p className='sr-only'>Total investido: {formattedTotal}</p>
      </CardHeader>
      <CardContent className='flex-1 pb-0'>
        <ChartContainer
          config={chartConfig}
          aria-hidden='true'
          className='mx-auto aspect-square max-h-[250px]'
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={formattedData}
              dataKey='amountInvested'
              nameKey='investment'
              innerRadius='60%'
              outerRadius='80%'
              strokeWidth={8}
              isAnimationActive={false}
              rootTabIndex={-1}
            >
              <Label
                content={({ viewBox }) => {
                  if (viewBox && 'cx' in viewBox && 'cy' in viewBox) {
                    return (
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor='middle'
                        dominantBaseline='middle'
                      >
                        <tspan
                          x={viewBox.cx}
                          y={viewBox.cy}
                          className='fill-foreground text-lg font-bold'
                        >
                          {formattedTotal}
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 24}
                          className='fill-muted-foreground'
                        >
                          Investidos
                        </tspan>
                      </text>
                    );
                  }
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className='flex-col gap-2 text-sm'>
        <ChartFooterCategoryData
          formattedData={formattedData}
          totalInvested={totalInvested}
        />
      </CardFooter>
    </Card>
  );
}

type FormattedInvestment = {
  investment: Category;
  amountInvested: number;
  fill: string;
};
type ChartFooterCategoryDataProps = {
  formattedData: FormattedInvestment[];
  totalInvested: number;
};

type ObjectiveStatus = 'over' | 'under' | 'on-target';

const STATUS_STYLES = {
  over: {
    label: 'acima da meta',
    className: 'text-amber-800 dark:text-amber-300',
    Icon: ArrowUp,
  },
  under: {
    label: 'abaixo da meta',
    className: 'text-muted-foreground',
    Icon: ArrowDown,
  },
  'on-target': {
    label: 'na meta',
    className: 'text-emerald-700 dark:text-emerald-300',
    Icon: Check,
  },
} as const;

function ChartFooterCategoryData(props: ChartFooterCategoryDataProps) {
  const { formattedData, totalInvested } = props;
  const { objectives } = useUserInformation();

  return (
    <ul className='flex w-full flex-col gap-2'>
      {formattedData.map((i) => {
        const percentInvested =
          totalInvested > 0 ? (i.amountInvested / totalInvested) * 100 : 0;
        const target = objectives?.[i.investment];
        const difference =
          typeof target === 'number' ? percentInvested - target : undefined;
        const status: ObjectiveStatus | undefined =
          difference === undefined
            ? undefined
            : Math.abs(difference) < 0.05
              ? 'on-target'
              : difference > 0
                ? 'over'
                : 'under';
        const statusStyle = status ? STATUS_STYLES[status] : undefined;
        const StatusIcon = statusStyle?.Icon;

        return (
          <li className='w-full' key={i.investment}>
            <div className='flex items-center gap-2'>
              <span
                aria-hidden='true'
                className='h-3 w-3 shrink-0 rounded-xs'
                style={{ backgroundColor: i.fill }}
              />
              <span className='flex-1'>
                {CATEGORY_BADGE_COLOR[i.investment]?.title ?? i.investment}
              </span>
              <span className='font-bold tabular-nums'>
                {percentInvested.toFixed(2)}%
              </span>
            </div>
            {statusStyle && StatusIcon && target !== undefined ? (
              <div
                className={`ml-5 flex items-center gap-1 text-xs ${statusStyle.className}`}
              >
                <StatusIcon className='size-3' aria-hidden='true' />
                <span>
                  {statusStyle.label} de {target}%
                </span>
              </div>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}
