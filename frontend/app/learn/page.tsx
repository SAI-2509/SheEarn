'use client';

import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { LearnBrowser } from '@/components/learn-browser';
import { useI18n } from '@/lib/i18n';

export default function PublicLearnPage() {
  const { t } = useI18n();
  return (
    <>
      <SiteHeader />
      <main id="main" className="container-page space-y-6 py-10">
        <div>
          <h1 className="font-display text-3xl font-semibold sm:text-4xl">{t('learn.title')}</h1>
          <p className="mt-2 max-w-2xl text-ink-soft">{t('learn.subtitle')}</p>
        </div>
        <LearnBrowser hrefBase="/learn" />
      </main>
      <SiteFooter />
    </>
  );
}
