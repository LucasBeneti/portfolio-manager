import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AssetsContent } from './content/assets/assets-content';
import { ObjectivesContent } from './content/objectives/content';
import { NewInvestmentContent } from './content/new-investment/content';
import { useTranslation } from 'react-i18next';

export function MainTabs() {
  const [activeTab, setActiveTab] = useState('assets');
  const { t } = useTranslation();

  return (
    <Tabs
      value={activeTab}
      onValueChange={setActiveTab}
      className='mx-auto mt-4 flex w-full max-w-[var(--content-max)] flex-col gap-4'
    >
      <TabsList className='w-full md:max-w-[400px]'>
        <TabsTrigger value='assets'>{t('tabs.assets')}</TabsTrigger>
        <TabsTrigger value='objectives'>{t('tabs.objectives')}</TabsTrigger>
        <TabsTrigger value='new-investment'>
          {t('tabs.newInvestment')}
        </TabsTrigger>
      </TabsList>
      <TabsContent value='assets'>
        <div
          key={`assets-${activeTab}`}
          className='animate-in fade-in zoom-in-95 duration-300 motion-reduce:animate-none'
        >
          <AssetsContent />
        </div>
      </TabsContent>
      <TabsContent value='objectives'>
        <div
          key={`objectives-${activeTab}`}
          className='animate-in fade-in zoom-in-95 duration-300 motion-reduce:animate-none'
        >
          <ObjectivesContent />
        </div>
      </TabsContent>
      <TabsContent value='new-investment'>
        <div
          key={`new-investment-${activeTab}`}
          className='animate-in fade-in zoom-in-95 duration-300 motion-reduce:animate-none'
        >
          <NewInvestmentContent />
        </div>
      </TabsContent>
    </Tabs>
  );
}
