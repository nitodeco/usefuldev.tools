import { useTranslations } from 'next-intl';
import React, { useState } from 'react';

import { CopyButton } from '@/components/molecules/CopyButton';
import { copyToClipboard } from '@/lib/copy';

import type { UrlOperationsResult } from '../types';

interface UrlOutputSectionProps {
  result: UrlOperationsResult;
}

export const UrlOutputSection: React.FC<UrlOutputSectionProps> = ({ result }) => {
  const t = useTranslations('tools.urlEncoder');
  const [copied, setCopied] = useState<boolean>(false);

  if (!result.result.output && !result.result.error) {
    return null;
  }

  const canCopy = result.result.output && result.result.isValid;

  return (
    <div className='space-y-4'>
      <div className='flex flex-wrap items-center justify-between gap-3'>
        <h2 className='text-xl font-semibold'>{t('output')}</h2>
      </div>

      {result.result.output && result.result.isValid && (
        <div className='space-y-3'>
          <div className='group relative overflow-hidden rounded-lg border bg-muted/50 p-4'>
            <pre className='word-break-break-all w-full overflow-x-auto pr-12 font-mono text-sm break-words whitespace-pre-wrap'>
              {result.result.output}
            </pre>

            <div className='absolute top-2 right-2 flex gap-1'>
              {canCopy && (
                <CopyButton
                  value={result.result.output}
                  onCopy={() => copyToClipboard(result.result.output, setCopied)}
                  copied={copied}
                />
              )}
            </div>
          </div>
        </div>
      )}

      {result.result.error && !result.result.isValid && (
        <div className='rounded-lg border border-destructive/20 bg-destructive/5 p-4'>
          <p className='text-sm text-destructive'>{result.result.error}</p>
        </div>
      )}
    </div>
  );
};
