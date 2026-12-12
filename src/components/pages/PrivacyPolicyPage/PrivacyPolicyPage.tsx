'use client';

import { useTranslations } from 'next-intl';
import React from 'react';

export const PrivacyPolicyPage: React.FC = () => {
  const t = useTranslations('privacy');

  return (
    <div className='container mx-auto max-w-4xl px-4 py-8'>
      <div className='space-y-12'>
        <div className='space-y-4'>
          <h1 className='text-4xl font-bold tracking-tight'>{t('title')}</h1>
          <p className='text-xl text-muted-foreground'>{t('subtitle')}</p>
          <p className='text-sm text-muted-foreground'>{t('lastUpdated', { date: '2025-07-29' })}</p>
        </div>

        <div className='space-y-10'>
          <section className='space-y-4'>
            <h2 className='border-b pb-2 text-2xl font-semibold tracking-tight'>{t('dataController.title')}</h2>
            <div className='space-y-3'>
              <p className='leading-relaxed text-muted-foreground'>
                <strong>{t('dataController.name')}</strong>
              </p>
              <p className='leading-relaxed text-muted-foreground'>{t('dataController.address')}</p>
              <p className='mt-4 leading-relaxed text-muted-foreground'>{t('dataController.contact')}</p>
            </div>
          </section>

          <section className='space-y-4'>
            <h2 className='border-b pb-2 text-2xl font-semibold tracking-tight'>{t('sections.overview.title')}</h2>
            <p className='leading-relaxed text-muted-foreground'>{t('sections.overview.content')}</p>
          </section>

          <section className='space-y-4'>
            <h2 className='border-b pb-2 text-2xl font-semibold tracking-tight'>{t('sections.legalBasis.title')}</h2>
            <p className='leading-relaxed text-muted-foreground'>{t('sections.legalBasis.content')}</p>
            <ul className='ml-6 space-y-2'>
              <li className='relative text-muted-foreground before:absolute before:-left-4 before:text-primary before:content-["•"]'>
                {t('sections.legalBasis.items.consent')}
              </li>
              <li className='relative text-muted-foreground before:absolute before:-left-4 before:text-primary before:content-["•"]'>
                {t('sections.legalBasis.items.legitimateInterests')}
              </li>
              <li className='relative text-muted-foreground before:absolute before:-left-4 before:text-primary before:content-["•"]'>
                {t('sections.legalBasis.items.technicalNecessity')}
              </li>
            </ul>
          </section>

          <section className='space-y-6'>
            <h2 className='border-b pb-2 text-2xl font-semibold tracking-tight'>{t('sections.dataCollected.title')}</h2>
            <p className='leading-relaxed text-muted-foreground'>{t('sections.dataCollected.intro')}</p>

            <div className='ml-4 space-y-6'>
              <div className='space-y-3'>
                <h3 className='text-lg font-medium text-green-600 dark:text-green-400'>
                  {t('sections.dataCollected.technical.title')}
                </h3>
                <p className='leading-relaxed text-muted-foreground'>
                  {t('sections.dataCollected.technical.description')}
                </p>
                <ul className='ml-6 space-y-2'>
                  <li className='relative text-muted-foreground before:absolute before:-left-4 before:text-primary before:content-["•"]'>
                    {t('sections.dataCollected.technical.items.cookies')}
                  </li>
                  <li className='relative text-muted-foreground before:absolute before:-left-4 before:text-primary before:content-["•"]'>
                    {t('sections.dataCollected.technical.items.localStorage')}
                  </li>
                  <li className='relative text-muted-foreground before:absolute before:-left-4 before:text-primary before:content-["•"]'>
                    {t('sections.dataCollected.technical.items.clientSide')}
                  </li>
                </ul>
              </div>

              <div className='space-y-3'>
                <h3 className='text-lg font-medium text-blue-600 dark:text-blue-400'>
                  {t('sections.dataCollected.analytics.title')}
                </h3>
                <p className='leading-relaxed text-muted-foreground'>
                  {t('sections.dataCollected.analytics.description')}
                </p>
                <ul className='ml-6 space-y-2'>
                  <li className='relative text-muted-foreground before:absolute before:-left-4 before:text-primary before:content-["•"]'>
                    {t('sections.dataCollected.analytics.items.pageViews')}
                  </li>
                  <li className='relative text-muted-foreground before:absolute before:-left-4 before:text-primary before:content-["•"]'>
                    {t('sections.dataCollected.analytics.items.interactions')}
                  </li>
                  <li className='relative text-muted-foreground before:absolute before:-left-4 before:text-primary before:content-["•"]'>
                    {t('sections.dataCollected.analytics.items.browserInfo')}
                  </li>
                  <li className='relative text-muted-foreground before:absolute before:-left-4 before:text-primary before:content-["•"]'>
                    {t('sections.dataCollected.analytics.items.geolocation')}
                  </li>
                  <li className='relative text-muted-foreground before:absolute before:-left-4 before:text-primary before:content-["•"]'>
                    {t('sections.dataCollected.analytics.items.referrer')}
                  </li>
                </ul>
                <div className='rounded-lg border-l-4 border-blue-500 bg-blue-50 p-4 dark:bg-blue-950/30'>
                  <p className='text-sm text-blue-700 dark:text-blue-300'>
                    {t('sections.dataCollected.analytics.anonymization')}
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className='space-y-4'>
            <h2 className='border-b pb-2 text-2xl font-semibold tracking-tight'>{t('sections.dataUsage.title')}</h2>
            <p className='leading-relaxed text-muted-foreground'>{t('sections.dataUsage.content')}</p>
            <ul className='ml-6 space-y-2'>
              <li className='relative text-muted-foreground before:absolute before:-left-4 before:text-primary before:content-["•"]'>
                {t('sections.dataUsage.items.functionality')}
              </li>
              <li className='relative text-muted-foreground before:absolute before:-left-4 before:text-primary before:content-["•"]'>
                {t('sections.dataUsage.items.improvement')}
              </li>
              <li className='relative text-muted-foreground before:absolute before:-left-4 before:text-primary before:content-["•"]'>
                {t('sections.dataUsage.items.performance')}
              </li>
              <li className='relative text-muted-foreground before:absolute before:-left-4 before:text-primary before:content-["•"]'>
                {t('sections.dataUsage.items.development')}
              </li>
            </ul>
          </section>

          <section className='space-y-6'>
            <h2 className='border-b pb-2 text-2xl font-semibold tracking-tight'>{t('sections.dataSharing.title')}</h2>
            <p className='leading-relaxed text-muted-foreground'>{t('sections.dataSharing.content')}</p>

            <div className='rounded-lg border bg-gray-50 p-6 dark:bg-gray-900/50'>
              <div className='space-y-3'>
                <h3 className='text-lg font-medium'>{t('sections.dataSharing.postHog.title')}</h3>
                <p className='leading-relaxed text-muted-foreground'>{t('sections.dataSharing.postHog.description')}</p>
                <ul className='ml-6 space-y-2'>
                  <li className='relative text-muted-foreground before:absolute before:-left-4 before:text-primary before:content-["•"]'>
                    <strong>Location:</strong> {t('sections.dataSharing.postHog.location')}
                  </li>
                  <li className='relative text-muted-foreground before:absolute before:-left-4 before:text-primary before:content-["•"]'>
                    <strong>Purpose:</strong> {t('sections.dataSharing.postHog.purpose')}
                  </li>
                  <li className='relative text-muted-foreground before:absolute before:-left-4 before:text-primary before:content-["•"]'>
                    <strong>Data Types:</strong> {t('sections.dataSharing.postHog.dataTypes')}
                  </li>
                  <li className='relative text-muted-foreground before:absolute before:-left-4 before:text-primary before:content-["•"]'>
                    <strong>Privacy:</strong> {t('sections.dataSharing.postHog.privacy')}
                  </li>
                </ul>
              </div>
            </div>

            <p className='leading-relaxed font-medium text-muted-foreground'>
              {t('sections.dataSharing.noOtherSharing')}
            </p>
          </section>

          <section className='space-y-4'>
            <h2 className='border-b pb-2 text-2xl font-semibold tracking-tight'>{t('sections.dataRetention.title')}</h2>
            <p className='leading-relaxed text-muted-foreground'>{t('sections.dataRetention.content')}</p>
            <ul className='ml-6 space-y-2'>
              <li className='relative text-muted-foreground before:absolute before:-left-4 before:text-primary before:content-["•"]'>
                {t('sections.dataRetention.items.essential')}
              </li>
              <li className='relative text-muted-foreground before:absolute before:-left-4 before:text-primary before:content-["•"]'>
                {t('sections.dataRetention.items.analytics')}
              </li>
              <li className='relative text-muted-foreground before:absolute before:-left-4 before:text-primary before:content-["•"]'>
                {t('sections.dataRetention.items.localStorage')}
              </li>
            </ul>
          </section>

          <section className='space-y-6'>
            <h2 className='border-b pb-2 text-2xl font-semibold tracking-tight'>{t('sections.cookies.title')}</h2>
            <p className='leading-relaxed text-muted-foreground'>{t('sections.cookies.description')}</p>

            <div className='ml-4 space-y-6'>
              <div className='space-y-3'>
                <h3 className='text-lg font-medium text-green-600 dark:text-green-400'>
                  {t('cookieTypes.necessary.title')}
                </h3>
                <p className='leading-relaxed text-muted-foreground'>{t('cookieTypes.necessary.description')}</p>
                <div className='space-y-1 text-sm text-muted-foreground'>
                  <p>
                    <strong>Purpose:</strong> {t('cookieTypes.necessary.purpose')}
                  </p>
                  <p>
                    <strong>Retention:</strong> {t('cookieTypes.necessary.retention')}
                  </p>
                </div>
                <ul className='ml-6 space-y-2'>
                  <li className='relative text-muted-foreground before:absolute before:-left-4 before:text-primary before:content-["•"]'>
                    {t('cookieTypes.necessary.examples.theme')}
                  </li>
                  <li className='relative text-muted-foreground before:absolute before:-left-4 before:text-primary before:content-["•"]'>
                    {t('cookieTypes.necessary.examples.sidebar')}
                  </li>
                  <li className='relative text-muted-foreground before:absolute before:-left-4 before:text-primary before:content-["•"]'>
                    {t('cookieTypes.necessary.examples.consent')}
                  </li>
                </ul>
              </div>

              <div className='space-y-3'>
                <h3 className='text-lg font-medium text-yellow-600 dark:text-yellow-400'>
                  {t('cookieTypes.preferences.title')}
                </h3>
                <p className='leading-relaxed text-muted-foreground'>{t('cookieTypes.preferences.description')}</p>
                <div className='space-y-1 text-sm text-muted-foreground'>
                  <p>
                    <strong>Purpose:</strong> {t('cookieTypes.preferences.purpose')}
                  </p>
                  <p>
                    <strong>Retention:</strong> {t('cookieTypes.preferences.retention')}
                  </p>
                </div>
                <ul className='ml-6 space-y-2'>
                  <li className='relative text-muted-foreground before:absolute before:-left-4 before:text-primary before:content-["•"]'>
                    {t('cookieTypes.preferences.examples.language')}
                  </li>
                  <li className='relative text-muted-foreground before:absolute before:-left-4 before:text-primary before:content-["•"]'>
                    {t('cookieTypes.preferences.examples.settings')}
                  </li>
                </ul>
              </div>

              <div className='space-y-3'>
                <h3 className='text-lg font-medium text-blue-600 dark:text-blue-400'>
                  {t('cookieTypes.analytics.title')}
                </h3>
                <p className='leading-relaxed text-muted-foreground'>{t('cookieTypes.analytics.description')}</p>
                <div className='space-y-1 text-sm text-muted-foreground'>
                  <p>
                    <strong>Purpose:</strong> {t('cookieTypes.analytics.purpose')}
                  </p>
                  <p>
                    <strong>Provider:</strong> {t('cookieTypes.analytics.provider')}
                  </p>
                  <p>
                    <strong>Retention:</strong> {t('cookieTypes.analytics.retention')}
                  </p>
                  <p>
                    <strong>Data Types:</strong> {t('cookieTypes.analytics.dataTypes')}
                  </p>
                </div>
                <div className='rounded-lg border-l-4 border-blue-500 bg-blue-50 p-4 dark:bg-blue-950/30'>
                  <p className='text-sm text-blue-700 dark:text-blue-300'>{t('cookieTypes.analytics.note')}</p>
                </div>
              </div>
            </div>
          </section>

          <section className='space-y-4'>
            <h2 className='border-b pb-2 text-2xl font-semibold tracking-tight'>{t('sections.rights.title')}</h2>
            <p className='leading-relaxed text-muted-foreground'>{t('sections.rights.content')}</p>
            <ul className='ml-6 space-y-2'>
              <li className='relative text-muted-foreground before:absolute before:-left-4 before:text-primary before:content-["•"]'>
                {t('sections.rights.items.access')}
              </li>
              <li className='relative text-muted-foreground before:absolute before:-left-4 before:text-primary before:content-["•"]'>
                {t('sections.rights.items.rectification')}
              </li>
              <li className='relative text-muted-foreground before:absolute before:-left-4 before:text-primary before:content-["•"]'>
                {t('sections.rights.items.erasure')}
              </li>
              <li className='relative text-muted-foreground before:absolute before:-left-4 before:text-primary before:content-["•"]'>
                {t('sections.rights.items.restriction')}
              </li>
              <li className='relative text-muted-foreground before:absolute before:-left-4 before:text-primary before:content-["•"]'>
                {t('sections.rights.items.portability')}
              </li>
              <li className='relative text-muted-foreground before:absolute before:-left-4 before:text-primary before:content-["•"]'>
                {t('sections.rights.items.objection')}
              </li>
              <li className='relative text-muted-foreground before:absolute before:-left-4 before:text-primary before:content-["•"]'>
                {t('sections.rights.items.withdraw')}
              </li>
              <li className='relative text-muted-foreground before:absolute before:-left-4 before:text-primary before:content-["•"]'>
                {t('sections.rights.items.complaint')}
              </li>
            </ul>
            <p className='mt-4 leading-relaxed text-muted-foreground'>{t('sections.rights.exercise')}</p>
          </section>

          <section className='space-y-4'>
            <h2 className='border-b pb-2 text-2xl font-semibold tracking-tight'>{t('sections.management.title')}</h2>
            <p className='leading-relaxed text-muted-foreground'>{t('sections.management.content')}</p>
            <ul className='ml-6 space-y-2'>
              <li className='relative text-muted-foreground before:absolute before:-left-4 before:text-primary before:content-["•"]'>
                {t('sections.management.items.cookies')}
              </li>
              <li className='relative text-muted-foreground before:absolute before:-left-4 before:text-primary before:content-["•"]'>
                {t('sections.management.items.browser')}
              </li>
              <li className='relative text-muted-foreground before:absolute before:-left-4 before:text-primary before:content-["•"]'>
                {t('sections.management.items.optOut')}
              </li>
              <li className='relative text-muted-foreground before:absolute before:-left-4 before:text-primary before:content-["•"]'>
                {t('sections.management.items.tools')}
              </li>
            </ul>
          </section>

          <section className='space-y-4'>
            <h2 className='border-b pb-2 text-2xl font-semibold tracking-tight'>{t('sections.changes.title')}</h2>
            <p className='leading-relaxed text-muted-foreground'>{t('sections.changes.content')}</p>
          </section>

          <section className='space-y-4'>
            <h2 className='border-b pb-2 text-2xl font-semibold tracking-tight'>{t('sections.contact.title')}</h2>
            <p className='leading-relaxed text-muted-foreground'>{t('sections.contact.content')}</p>
            <ul className='ml-6 space-y-2'>
              <li className='relative text-muted-foreground before:absolute before:-left-4 before:text-primary before:content-["•"]'>
                {t('sections.contact.methods.github')}
              </li>
              <li className='relative text-muted-foreground before:absolute before:-left-4 before:text-primary before:content-["•"]'>
                {t('sections.contact.methods.email')}
              </li>
            </ul>
            <p className='mt-4 leading-relaxed text-muted-foreground'>{t('sections.contact.response')}</p>
          </section>

          <section className='space-y-4'>
            <h2 className='border-b pb-2 text-2xl font-semibold tracking-tight'>{t('sections.supervisory.title')}</h2>
            <p className='leading-relaxed text-muted-foreground'>{t('sections.supervisory.content')}</p>
          </section>
        </div>
      </div>
    </div>
  );
};
