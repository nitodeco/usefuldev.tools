'use client';

import { useTranslations } from 'next-intl';
import React from 'react';

import { UrlInputSection } from './partials/UrlInputSection';
import { UrlOutputSection } from './partials/UrlOutputSection';
import { useUrlOperations } from './partials/useUrlOperations';

export const UrlEncoderPage: React.FC = () => {
  const t = useTranslations('tools.urlEncoder');
  const { input, setInput, mode, setMode, useComponentEncoding, setUseComponentEncoding, result } = useUrlOperations();

  return (
    <div className='container mx-auto max-w-4xl space-y-8 md:p-6'>
      <div className='space-y-2'>
        <h1 className='text-3xl font-bold tracking-tight'>{t('title')}</h1>
        <p className='text-muted-foreground'>{t('description')}</p>
      </div>

      <div className='space-y-6'>
        <UrlInputSection
          mode={mode}
          onModeChange={setMode}
          input={input}
          onInputChange={setInput}
          useComponentEncoding={useComponentEncoding}
          onEncodingTypeChange={setUseComponentEncoding}
        />

        <UrlOutputSection result={result} />
      </div>
    </div>
  );
};
