'use client';

import { RefreshCw } from 'lucide-react';
import { useTranslations } from 'next-intl';
import React, { useState } from 'react';

import { Button } from '@/components/atoms/Button';
import { copyToClipboard } from '@/lib/copy';

import { InputSection } from './partials/InputSection';
import { MarkdownModeSelect } from './partials/MarkdownModeSelect';
import { OutputSection } from './partials/OutputSection';
import { PreviewSection } from './partials/PreviewSection';
import { useMarkdownOperations } from './partials/useMarkdownOperations';

export const MarkdownPage: React.FC = () => {
  const t = useTranslations('tools.markdown');
  const [copiedMarkdown, setCopiedMarkdown] = useState(false);
  const [copiedHtml, setCopiedHtml] = useState(false);

  const {
    markdownInput,
    htmlInput,
    mode,
    convertedOutput,
    handleMarkdownChange,
    handleHtmlChange,
    handleModeChange,
    clearAll,
  } = useMarkdownOperations();

  const handleCopyMarkdown = () => {
    const textToCopy = mode === 'html-to-markdown' ? convertedOutput : markdownInput;

    void copyToClipboard(textToCopy, setCopiedMarkdown);
  };

  const handleCopyHtml = () => {
    const textToCopy = mode === 'markdown-to-html' ? convertedOutput : htmlInput;

    void copyToClipboard(textToCopy, setCopiedHtml);
  };

  return (
    <div className='container mx-auto max-w-7xl space-y-8 md:p-6'>
      <div className='space-y-2'>
        <h1 className='text-3xl font-bold tracking-tight'>{t('title')}</h1>
        <p className='text-muted-foreground'>{t('description')}</p>
      </div>

      <div className='flex flex-wrap items-center justify-between gap-3'>
        <MarkdownModeSelect mode={mode} handleModeChange={handleModeChange} />

        <Button variant='outline' onClick={clearAll} disabled={!markdownInput && !htmlInput}>
          <RefreshCw className='mr-2 h-4 w-4' />
          {t('clearAll')}
        </Button>
      </div>

      <div className='grid grid-cols-1 gap-6 lg:grid-cols-2'>
        {mode === 'markdown-to-html' ? (
          <>
            <InputSection
              value={markdownInput}
              onChange={handleMarkdownChange}
              placeholder={t('markdownPlaceholder')}
              label={t('markdownInput')}
              onCopy={handleCopyMarkdown}
              copied={copiedMarkdown}
            />
            <OutputSection
              value={convertedOutput}
              label={t('htmlOutput')}
              onCopy={handleCopyHtml}
              copied={copiedHtml}
            />
          </>
        ) : (
          <>
            <InputSection
              value={htmlInput}
              onChange={handleHtmlChange}
              placeholder={t('htmlPlaceholder')}
              label={t('htmlOutput')}
              onCopy={handleCopyHtml}
              copied={copiedHtml}
            />
            <OutputSection
              value={convertedOutput}
              label={t('markdownInput')}
              onCopy={handleCopyMarkdown}
              copied={copiedMarkdown}
            />
          </>
        )}
      </div>

      {mode === 'markdown-to-html' && convertedOutput && (
        <div className='mt-8'>
          <PreviewSection html={convertedOutput} label={t('preview')} />
        </div>
      )}
    </div>
  );
};
