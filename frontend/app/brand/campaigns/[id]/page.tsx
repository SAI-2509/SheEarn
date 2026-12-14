'use client';

import * as React from 'react';
import { use } from 'react';
import Link from 'next/link';
import { ArrowLeft, Users, Clock, IndianRupee, Eye, ShoppingBag } from 'lucide-react';
import { ApplicationReviewCard } from '@/components/application-review';
import { Badge, Button, Card, EmptyState, ErrorState, Skeleton } from '@/components/ui';
import { useApi } from '@/hooks/useApi';
import { inr, compactNumber, deadlineLabel, formatDate, LABELS } from '@/lib/utils';
import { cn } from '@/lib/utils';
import type { Campaign, Application, ContentPerformance } from '@/types';
import { useI18n } from '@/lib/i18n';

interface CampaignDetailData {
  campaign: Campaign;
  applications: Application[];
  performance: ContentPerformance[];
}

export default function BrandCampaignDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { t } = useI18n();
  const filters = [
    ['ALL', t('campaign.detail.all')],
    ['PENDING', t('campaign.detail.new')],
    ['SHORTLISTED', t('campaign.detail.shortlisted')],
    ['APPROVED', t('campaign.detail.selectedFilter')],
    ['SUBMITTED', t('campaign.detail.submitted')],
    ['CONTENT_APPROVED', t('campaign.detail.completed')],
    ['REJECTED', t('campaign.detail.declined')],
  ] as const;
  const { id } = use(params);
  const { data, loading, error, reload } = useApi<CampaignDetailData>(`/api/brands/campaigns/${id}`);
  const [filter, setFilter] = React.useState<string>('ALL');

  if (loading) {
    return (
      <div className="container-page space-y-6 py-8">
        <Skeleton className="h-9 w-2/3" />
        <Skeleton className="h-32" />
        <Skeleton className="h-64" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="container-page py-8">
        <ErrorState message={error ?? t('state.error.generic')} onRetry={reload} />
      </div>
    );
  }

  const { campaign, applications, performance } = data;
  const visible = filter === 'ALL' ? applications : applications.filter((a) => a.status === filter);

  const counts = applications.reduce<Record<string, number>>((acc, a) => {
    acc[a.status] = (acc[a.status] ?? 0) + 1;
    return acc;
  }, {});

  const totals = performance.reduce(
    (acc, p) => ({
      views: acc.views + p.views,
      conversions: acc.conversions + p.conversions,
      revenue: acc.revenue + p.revenue,
    }),
    { views: 0, conversions: 0, revenue: 0 }
  );

  return (
    <div className="container-page space-y-6 py-8">
      <Link
        href="/brand/campaigns"
        className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        {t('campaign.detail.back')}
      </Link>

      {/* ------------------------------- Header ------------------------------- */}
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge
            tone={
              campaign.status === 'OPEN' ? 'success' : campaign.status === 'IN_PROGRESS' ? 'warn' : 'neutral'
            }
          >
            {campaign.status === 'IN_PROGRESS' ? t('campaign.detail.inProgress') : campaign.status.toLowerCase()}
          </Badge>
          <Badge tone="outline">{campaign.category}</Badge>
          <Badge tone="neutral">{LABELS.paymentType[campaign.paymentType]}</Badge>
        </div>
        <h1 className="mt-3 font-display text-2xl font-semibold sm:text-3xl">{campaign.title}</h1>
        <p className="mt-1 text-ink-muted">{campaign.productName}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          [Users, t('campaign.detail.applications'), String(applications.length)],
          [IndianRupee, t('campaign.detail.budget'), inr(campaign.budget)],
          [Clock, t('campaign.detail.deadline'), deadlineLabel(campaign.deadline)],
          [Users, t('campaign.detail.selected'), `${campaign.selectedCreators?.length ?? 0} of ${campaign.slots}`],
        ].map(([Icon, label, value]) => {
          const IconComponent = Icon as typeof Users;
          return (
            <Card key={label as string} className="p-4">
              <p className="flex items-center gap-1.5 text-sm text-ink-muted">
                <IconComponent className="h-4 w-4" aria-hidden="true" />
                {label as string}
              </p>
              <p className="mt-1.5 font-display text-xl font-semibold">{value as string}</p>
            </Card>
          );
        })}
      </div>

      {/* ----------------------------- Performance ---------------------------- */}
      {performance.length > 0 && (
        <Card className="p-5">
          <h2 className="font-display text-lg font-semibold">{t('campaign.detail.performance')}</h2>
          <dl className="mt-4 grid grid-cols-2 gap-5 sm:grid-cols-4">
            {[
              [Eye, t('campaign.detail.views'), compactNumber(totals.views)],
              [ShoppingBag, t('campaign.detail.sales'), String(totals.conversions)],
              [IndianRupee, t('campaign.detail.salesValue'), inr(totals.revenue)],
              [Users, t('campaign.detail.contentPieces'), String(performance.length)],
            ].map(([Icon, label, value]) => {
              const IconComponent = Icon as typeof Eye;
              return (
                <div key={label as string}>
                  <dt className="flex items-center gap-1.5 text-sm text-ink-muted">
                    <IconComponent className="h-4 w-4" aria-hidden="true" />
                    {label as string}
                  </dt>
                  <dd className="mt-1 font-display text-2xl font-semibold">{value as string}</dd>
                </div>
              );
            })}
          </dl>
        </Card>
      )}

      {/* ------------------------------- Brief -------------------------------- */}
      <Card className="p-5">
        <h2 className="font-display text-lg font-semibold">{t('campaign.detail.briefPosted')}</h2>
        <p className="mt-2 whitespace-pre-line leading-relaxed text-ink-soft">{campaign.description}</p>
        <dl className="mt-4 grid gap-4 border-t border-line pt-4 sm:grid-cols-2">
          <div>
            <dt className="text-sm font-medium text-ink-muted">{t('campaign.detail.deliverables')}</dt>
            <dd className="mt-1.5">
              <ul className="space-y-1 text-sm text-ink-soft">
                {campaign.deliverables.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-ink-muted">{t('campaign.detail.skills')}</dt>
            <dd className="mt-1.5 flex flex-wrap gap-1.5">
              {campaign.requiredSkills.map((skill) => (
                <Badge key={skill} tone="neutral">
                  {skill}
                </Badge>
              ))}
            </dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-ink-muted">{t('campaign.detail.deadline')}</dt>
            <dd className="mt-1 text-sm text-ink-soft">{formatDate(campaign.deadline)}</dd>
          </div>
          {campaign.licensingTerms && (
            <div>
              <dt className="text-sm font-medium text-ink-muted">{t('campaign.detail.licensing')}</dt>
              <dd className="mt-1 text-sm text-ink-soft">{campaign.licensingTerms}</dd>
            </div>
          )}
        </dl>
      </Card>

      {/* ---------------------------- Applications ---------------------------- */}
      <section aria-labelledby="applications-heading">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="applications-heading" className="font-display text-xl font-semibold">
            {t('campaign.detail.applicationsCount', { count: applications.length })}
          </h2>
        </div>

        <div role="tablist" aria-label={t('campaign.detail.filter')} className="mt-4 flex flex-wrap gap-2">
          {filters.map(([value, label]) => {
            const count = value === 'ALL' ? applications.length : (counts[value] ?? 0);
            if (value !== 'ALL' && count === 0) return null;
            return (
              <button
                key={value}
                role="tab"
                aria-selected={filter === value}
                onClick={() => setFilter(value)}
                className={cn(
                  'inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm transition-colors',
                  filter === value
                    ? 'bg-primary text-white'
                    : 'border border-line bg-white text-ink-soft hover:border-ink-muted/40'
                )}
              >
                {label}
                <span
                  className={cn(
                    'rounded-full px-1.5 text-xs',
                    filter === value ? 'bg-white/20' : 'bg-line/70'
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {visible.length === 0 ? (
          <EmptyState
            className="mt-5"
            title={
              applications.length === 0
                ? t('campaign.detail.empty')
                : t('campaign.detail.emptyGroup')
            }
            description={
              applications.length === 0
                ? t('campaign.detail.emptyBody')
                : t('campaign.detail.emptyGroupBody')
            }
          />
        ) : (
          <ul className="mt-5 space-y-4">
            {visible.map((application) => (
              <li key={application._id}>
                <ApplicationReviewCard application={application} onChanged={reload} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
