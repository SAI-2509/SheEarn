'use client';

import Link from 'next/link';
import { Plus, Users, Clock, ArrowRight } from 'lucide-react';
import { PageHeader } from '@/components/app-shell';
import { Badge, Button, Card, CardSkeleton, EmptyState, ErrorState } from '@/components/ui';
import { useApi } from '@/hooks/useApi';
import { inr, deadlineLabel, LABELS } from '@/lib/utils';
import type { Campaign } from '@/types';
import { useI18n } from '@/lib/i18n';

export default function BrandCampaignsPage() {
  const { t } = useI18n();
  const { data, loading, error, reload } = useApi<Campaign[]>('/api/brands/campaigns');

  return (
    <div className="container-page space-y-6 py-8">
      <PageHeader
        title={t('brand.campaigns.title')}
        description={t('brand.campaigns.subtitle')}
        action={
          <Button asChild>
            <Link href="/brand/campaigns/new">
              <Plus className="h-4 w-4" aria-hidden="true" />
              {t('brand.campaigns.create')}
            </Link>
          </Button>
        }
      />

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {[0, 1, 2, 3].map((i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={reload} />
      ) : !data?.length ? (
        <EmptyState
          title={t('brand.campaigns.empty.title')}
          description={t('brand.campaigns.empty.body')}
          action={
            <Button asChild>
              <Link href="/brand/campaigns/new">{t('brand.campaigns.create')}</Link>
            </Button>
          }
        />
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
          {data.map((campaign) => {
            const counts = campaign.applicationsByStatus ?? {};
            const pending = counts.PENDING ?? 0;
            const needsReview = (counts.SUBMITTED ?? 0) > 0;

            return (
              <li key={campaign._id}>
                <Card className="flex h-full flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <Badge
                      tone={
                        campaign.status === 'OPEN'
                          ? 'success'
                          : campaign.status === 'IN_PROGRESS'
                            ? 'warn'
                            : 'neutral'
                      }
                    >
                      {campaign.status === 'IN_PROGRESS' ? 'In progress' : campaign.status.toLowerCase()}
                    </Badge>
                    {needsReview && <Badge tone="primary">Content waiting for review</Badge>}
                  </div>

                  <h2 className="mt-3 font-display text-lg font-semibold leading-snug">
                    <Link href={`/brand/campaigns/${campaign._id}`} className="hover:text-primary">
                      {campaign.title}
                    </Link>
                  </h2>
                  <p className="mt-1 text-sm text-ink-muted">{campaign.productName}</p>

                  <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                    <div>
                      <dt className="text-ink-muted">Budget</dt>
                      <dd className="font-medium text-ink">{inr(campaign.budget)}</dd>
                    </div>
                    <div>
                      <dt className="text-ink-muted">Pays</dt>
                      <dd className="font-medium text-ink">{LABELS.paymentType[campaign.paymentType]}</dd>
                    </div>
                    {campaign.affiliateCommission > 0 && (
                      <div>
                        <dt className="text-ink-muted">Commission</dt>
                        <dd className="font-medium text-moss">{campaign.affiliateCommission}%</dd>
                      </div>
                    )}
                  </dl>

                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4 text-sm">
                    <span className="flex items-center gap-4 text-ink-muted">
                      <span className="flex items-center gap-1.5">
                        <Users className="h-4 w-4" aria-hidden="true" />
                        {campaign.applicationCount}
                        {pending > 0 && <span className="font-medium text-primary">({pending} new)</span>}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-4 w-4" aria-hidden="true" />
                        {deadlineLabel(campaign.deadline)}
                      </span>
                    </span>
                    <Link
                      href={`/brand/campaigns/${campaign._id}`}
                      className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
                    >
                      Manage
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </Card>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
