'use client';

import { useTranslations } from 'next-intl';
import React, { useEffect, useEffectEvent, useState } from 'react';
import { v1 as uuidv1, v6 as uuidv6, v7 as uuidv7 } from 'uuid';

import { Button } from '@/components/atoms/Button';
import { CopyButton } from '@/components/molecules/CopyButton';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAnalytics } from '@/hooks/use-analytics';
import { copyToClipboard } from '@/lib/copy';

import type { UuidVersion } from './types';

const GENERATOR_BY_VERSION = {
  v1: () => uuidv1(),
  v4: () => crypto.randomUUID(),
  v6: () => uuidv6(),
  v7: () => uuidv7(),
};

export const UuidPage: React.FC = () => {
  const t = useTranslations('tools.uuid');
  const { track } = useAnalytics();
  const [selectedVersion, setSelectedVersion] = useState<UuidVersion>('v4');
  const [generatedUuid, setGeneratedUuid] = useState<string>(() => crypto.randomUUID());
  const [copied, setCopied] = useState<boolean>(false);

  const handleGenerate = (version: UuidVersion) => {
    setSelectedVersion(version);
    const newUuid = GENERATOR_BY_VERSION[version]();

    setGeneratedUuid(newUuid);
    setCopied(false);

    track('uuid_generated', {
      version,
      uuid_length: newUuid.length,
    });
  };

  const trackInitialUuid = useEffectEvent(() => {
    track('uuid_generated', { version: selectedVersion, uuid_length: generatedUuid.length });
  });

  useEffect(() => {
    trackInitialUuid();
  }, []);

  const uuidVersions: { value: UuidVersion; label: string }[] = [
    { value: 'v1', label: t('versions.v1') },
    { value: 'v4', label: t('versions.v4') },
    { value: 'v6', label: t('versions.v6') },
    { value: 'v7', label: t('versions.v7') },
  ];

  return (
    <div className='container mx-auto max-w-4xl space-y-8 md:p-6'>
      <div className='space-y-2'>
        <h1 className='text-3xl font-bold tracking-tight'>{t('title')}</h1>
        <p className='text-muted-foreground'>{t('description')}</p>
      </div>

      <div className='space-y-6'>
        <div className='flex flex-wrap items-center justify-between gap-3'>
          <h2 className='text-xl font-semibold'>{t('generatedUuids')}</h2>
          <div className='flex flex-wrap items-center gap-3'>
            <Select value={selectedVersion} onValueChange={handleGenerate}>
              <SelectTrigger className='w-48'>
                <SelectValue placeholder={t('selectVersion')} />
              </SelectTrigger>
              <SelectContent>
                {uuidVersions.map((version) => (
                  <SelectItem key={version.value} value={version.value}>
                    {version.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button onClick={() => handleGenerate(selectedVersion)}>{t('generateSingle')}</Button>
          </div>
        </div>

        {generatedUuid && (
          <div className='flex items-center gap-3 rounded-lg border p-6'>
            <Badge variant='secondary' className='text-sm'>
              {selectedVersion.toUpperCase()}
            </Badge>
            <code className='flex-1 font-mono text-lg break-all'>{generatedUuid}</code>
            <CopyButton
              value={generatedUuid}
              onCopy={() => copyToClipboard(generatedUuid, setCopied)}
              copied={copied}
            />
          </div>
        )}
      </div>
    </div>
  );
};
