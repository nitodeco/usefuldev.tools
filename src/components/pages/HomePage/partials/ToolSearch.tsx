import { Search } from 'lucide-react';
import { useTranslations } from 'next-intl';
import React from 'react';

import { Input } from '@/components/ui/input';
import { useAnalytics } from '@/hooks/use-analytics';

export type Props = {
  searchQuery: string;
  setSearchQuery: (value: string) => void;
};

export const ToolSearch: React.FC<Props> = ({ searchQuery, setSearchQuery }) => {
  const t = useTranslations('home');
  const { track } = useAnalytics();

  return (
    <div className='relative'>
      <Search className='absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 transform text-muted-foreground' />
      <Input
        placeholder={t('search.placeholder')}
        value={searchQuery}
        onChange={(e) => {
          setSearchQuery(e.target.value);
          track('search_query_changed', { query: e.target.value });
        }}
        className='h-12 pl-10 text-base'
      />
    </div>
  );
};
