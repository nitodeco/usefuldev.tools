import { useTranslations } from 'next-intl';
import React, { useState } from 'react';

import { CopyButton } from '@/components/molecules/CopyButton';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { copyToClipboard } from '@/lib/copy';

interface JsonOutputSectionProps {
  formattedJson: string;
  isValid: boolean | null;
  onFormatJson: () => void;
  onMinifyJson: () => void;
}

export const JsonOutputSection: React.FC<JsonOutputSectionProps> = ({
  formattedJson,
  isValid,
  onFormatJson,
  onMinifyJson,
}) => {
  const t = useTranslations('tools.json');
  const [copied, setCopied] = useState<boolean>(false);

  if (isValid !== true) return null;

  return (
    <div className='space-y-4'>
      <div className='flex flex-wrap items-center justify-between gap-3'>
        <h2 className='text-xl font-semibold'>{t('formattedOutput')}</h2>
        <div className='flex items-center gap-2'>
          <Button variant='outline' size='sm' onClick={onFormatJson}>
            {t('formatJson')}
          </Button>
          <Button variant='outline' size='sm' onClick={onMinifyJson}>
            {t('minifyJson')}
          </Button>
          <CopyButton value={formattedJson} onCopy={() => copyToClipboard(formattedJson, setCopied)} copied={copied} />
        </div>
      </div>

      <Card className='p-4'>
        <pre className='max-h-96 overflow-auto font-mono text-sm whitespace-pre-wrap'>{formattedJson}</pre>
      </Card>
    </div>
  );
};
