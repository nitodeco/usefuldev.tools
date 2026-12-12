import { useTranslations } from 'next-intl';
import Link from 'next/link';
import React from 'react';

import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { type Page } from '@/config/pages';

export type Props = {
  page: Page;
};

export const ToolCard: React.FC<Props> = ({ page }) => {
  const toolKey = page.key.split('.')[1];
  // @ts-expect-error
  const t = useTranslations(`tools.${toolKey}`);

  return (
    <Link key={page.key} href={page.href} className='group flex h-full'>
      <Card className='flex h-full w-full cursor-pointer flex-col border-1 py-2 hover:border-primary/20'>
        <CardHeader className='flex-1 space-y-1 p-4'>
          <div className='flex items-start justify-between'>
            <div className='flex items-center gap-3'>
              {page.icon && <page.icon className='h-5 w-5 text-muted-foreground' />}
              <CardTitle className='text-base leading-tight'>{t('title')}</CardTitle>
            </div>
          </div>
          <CardDescription className='line-clamp-2 text-sm leading-tight'>{t('description')}</CardDescription>
        </CardHeader>
      </Card>
    </Link>
  );
};
