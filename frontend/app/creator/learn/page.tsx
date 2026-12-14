'use client';

import { PageHeader } from '@/components/app-shell';
import { LearnBrowser } from '@/components/learn-browser';
import { useI18n } from '@/lib/i18n';

export default function CreatorLearnPage() {
  const { t } = useI18n();
  return (
    <div className="container-page space-y-6 py-6 sm:py-8">
      <PageHeader title={t('learn.title')} description={t('learn.subtitle')} />
      <LearnBrowser hrefBase="/creator/learn" />
    </div>
  );
}
