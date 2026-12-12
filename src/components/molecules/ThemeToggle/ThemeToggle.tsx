'use client';

import { Moon, Sun } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useTheme } from 'next-themes';
import React from 'react';

import { Switch } from '@/components/atoms/Switch';
import { Theme } from '@/types/theme';

export const ThemeToggle: React.FC = () => {
  const { setTheme, resolvedTheme } = useTheme();
  const t = useTranslations('themeToggle');
  const toggleTheme = () => {
    setTheme(resolvedTheme === Theme.LIGHT ? Theme.DARK : Theme.LIGHT);
  };

  const isDark = resolvedTheme === Theme.DARK;

  if (!resolvedTheme) {
    return (
      <div className='flex items-center gap-2 opacity-50'>
        <Sun className='h-[1.2rem] w-[1.2rem]' />
        <Switch disabled aria-label='Loading theme toggle' />
        <Moon className='h-[1.2rem] w-[1.2rem]' />
      </div>
    );
  }

  return (
    <div className='group flex items-center gap-2'>
      <Sun
        className={`h-[1.2rem] w-[1.2rem] transition-all duration-200 group-data-[collapsible=icon]:hidden ${
          isDark ? 'scale-90 text-muted-foreground opacity-50' : 'scale-100 text-foreground opacity-100'
        }`}
        aria-hidden='true'
      />
      <Switch
        checked={isDark}
        onCheckedChange={toggleTheme}
        aria-label={t('toggleTheme')}
        className='focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2'
      />
      <Moon
        className={`h-[1.2rem] w-[1.2rem] transition-all duration-200 group-data-[collapsible=icon]:hidden ${
          isDark ? 'scale-100 text-foreground opacity-100' : 'scale-90 text-muted-foreground opacity-50'
        }`}
        aria-hidden='true'
      />
    </div>
  );
};
