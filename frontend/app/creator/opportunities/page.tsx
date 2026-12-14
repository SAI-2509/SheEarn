'use client';

import { PageHeader } from '@/components/app-shell';
import { OpportunitiesBrowser } from '@/components/opportunities-browser';
import { useI18n } from '@/lib/i18n';

export default function CreatorOpportunitiesPage() {
  const { t } = useI18n();
  return (
    <div className="container-page space-y-6 py-8">
      <PageHeader
        title={t('creator.opportunities.title')}
        description={t('creator.opportunities.subtitle')}
      />
      <OpportunitiesBrowser hrefBase="/creator/opportunities" />
    </div>
  );
}
