'use client';

import { PageHeader } from '@/components/app-shell';
import { PortfolioView } from '@/components/portfolio-view';
import { useI18n } from '@/lib/i18n';

export default function MyPortfolioPage() {
  const { t } = useI18n();
  return (
    <div className="container-page space-y-6 py-6 sm:py-8">
      <PageHeader title={t('portfolio.title')} description={t('portfolio.subtitle')} />
      <PortfolioView path="/api/creators/portfolio" isOwner />
    </div>
  );
}
