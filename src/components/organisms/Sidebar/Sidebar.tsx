'use client';

import { Wrench } from 'lucide-react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import posthog from 'posthog-js';
import React, { type ReactNode } from 'react';

import {
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  Sidebar as SidebarPrimitive,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from '@/components/ui/sidebar';
import { pages } from '@/config/pages';

type Props = {
  children: ReactNode;
  defaultOpen?: boolean;
};

export const Sidebar: React.FC<Props> = ({ children, defaultOpen = true }) => {
  const t = useTranslations();

  return (
    <SidebarProvider defaultOpen={defaultOpen}>
      <SidebarPrimitive collapsible='icon' className='group'>
        <SidebarHeader className='border-b border-sidebar-border p-4'>
          <Link href='/' aria-label={t('sidebar.appName')} className='flex items-center gap-2'>
            <Wrench className='h-5 w-5' />
            <h2 className='truncate text-lg font-semibold group-data-[collapsible=icon]:hidden'>
              {t('sidebar.appName')}
            </h2>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel className='group-data-[collapsible=icon]:sr-only'>
              {t('sidebar.navigation')}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {pages
                  .filter((page) => page.showInSidebar)
                  .map((page) => (
                    <SidebarMenuItem key={page.key}>
                      {/* @ts-expect-error */}
                      <SidebarMenuButton asChild tooltip={t(page.key)}>
                        <a href={page.href} onClick={() => posthog.capture(`${page.key} clicked`)}>
                          {page.icon && <page.icon className='h-4 w-4' />}
                          {/* @ts-expect-error */}
                          <span className='group-data-[collapsible=icon]:sr-only'>{t(page.key)}</span>
                        </a>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarBorderToggle />
      </SidebarPrimitive>
      <main className='flex min-h-screen min-w-0 flex-1 flex-col'>
        <div className='flex items-center gap-2 border-b px-3 py-3 md:hidden'>
          <SidebarTrigger className='size-11' />
          <Link href='/' className='font-semibold'>
            {t('sidebar.appName')}
          </Link>
        </div>
        {children}
      </main>
    </SidebarProvider>
  );
};

const SidebarBorderToggle = () => {
  const { toggleSidebar } = useSidebar();

  return (
    <button
      type='button'
      className='absolute top-0 right-0 h-full w-1 cursor-col-resize bg-transparent transition-colors hover:bg-border/50'
      onClick={toggleSidebar}
      aria-label='Toggle sidebar'
    />
  );
};
