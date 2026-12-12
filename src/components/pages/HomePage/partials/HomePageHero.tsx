import { useTranslations } from 'next-intl';
import React from 'react';

export const HomePageHero: React.FC = () => {
  const t = useTranslations('home');

  return (
    <div className='space-y-4 pt-8 pb-6 text-center'>
      <h1 className='bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-4xl font-bold tracking-tight text-transparent'>
        {t('title')}
      </h1>
      <p className='mx-auto max-w-2xl text-muted-foreground'>{t('description')}</p>
    </div>
  );
};
