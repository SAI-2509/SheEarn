'use client';

import Link from 'next/link';
import {
  IndianRupee,
  Link2,
  CheckCircle2,
  TrendingUp,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { PageHeader } from '@/components/app-shell';
import { StatCard } from '@/components/stat-card';
import { CampaignCard } from '@/components/campaign-card';
import {
  Button,
  Card,
  CardSkeleton,
  Badge,
  EmptyState,
  ErrorState,
  Skeleton,
} from '@/components/ui';
import { useApi } from '@/hooks/useApi';
import { inr, compactNumber, relativeTime } from '@/lib/utils';
import { useI18n } from '@/lib/i18n';
import type { CreatorDashboard, Campaign } from '@/types';

export default function CreatorDashboardPage() {
  const { data, loading, error, reload } = useApi<CreatorDashboard>('/api/creators/dashboard');
  const { t } = useI18n();

  if (loading) {
    return (
      <div className="container-page space-y-6 py-6 sm:py-8">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-24" />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-[7.5rem]" />
          ))}
        </div>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <div className="grid gap-4 sm:grid-cols-2">
            <CardSkeleton />
            <CardSkeleton />
          </div>
          <Skeleton className="h-72" />
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="container-page py-6 sm:py-8">
        <ErrorState message={error ?? t('state.error.generic')} onRetry={reload} />
      </div>
    );
  }

  const { stats, creator, recommended, recentApplications } = data;
  const firstName = creator.name?.split(' ')[0] ?? '';
  const isNew = stats.totalEarnings === 0 && stats.campaignsCompleted === 0;

  return (
    <div className="container-page space-y-6 py-6 sm:py-8">
      <PageHeader
        title={t('dashboard.greeting', { name: firstName })}
        description={t(isNew ? 'dashboard.subtitle.new' : 'dashboard.subtitle.returning')}
        action={
          <Button asChild className="shrink-0">
            <Link href="/creator/opportunities">
              {t('dashboard.findOpportunities')}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        }
      />

      {/* -------------------------------- Stats ------------------------------- */}
      <section aria-labelledby="stats-heading">
        <h2 id="stats-heading" className="sr-only">
          {t('dashboard.stats.heading')}
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label={t('dashboard.stats.totalEarnings')}
            value={inr(stats.totalEarnings)}
            hint={t('dashboard.stats.totalEarnings.hint')}
            icon={IndianRupee}
            tone="primary"
          />
          <StatCard
            label={t('dashboard.stats.affiliateEarnings')}
            value={inr(stats.affiliateEarnings)}
            hint={t('dashboard.stats.affiliateEarnings.hint', {
              conversions: stats.conversions,
              clicks: compactNumber(stats.clicks),
            })}
            icon={Link2}
            tone="moss"
          />
          <StatCard
            label={t('dashboard.stats.campaignsCompleted')}
            value={stats.campaignsCompleted}
            hint={
              stats.activeApplications > 0
                ? t('dashboard.stats.campaignsCompleted.hint', { count: stats.activeApplications })
                : t('dashboard.stats.campaignsCompleted.empty')
            }
            icon={CheckCircle2}
            tone="sky"
          />
          <StatCard
            label={t('dashboard.stats.salesGenerated')}
            value={inr(stats.salesGenerated)}
            hint={t('dashboard.stats.salesGenerated.hint')}
            icon={TrendingUp}
            tone="clay"
          />
        </div>
      </section>

      {/* minmax(0,…) stops long titles from forcing the grid wider than the page. */}
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        {/* --------------------------- Recommendations -------------------------- */}
        <section aria-labelledby="recommended-heading" className="min-w-0 space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h2 id="recommended-heading" className="font-display text-xl font-semibold">
              {t('dashboard.recommended')}
            </h2>
            <Link
              href="/creator/opportunities"
              className="text-sm font-medium text-primary hover:underline"
            >
              {t('common.viewAll')}
            </Link>
          </div>

          {recommended.length === 0 ? (
            <EmptyState
              title={t('dashboard.recommended.empty.title')}
              description={t('dashboard.recommended.empty.body')}
              action={
                <div className="flex flex-wrap justify-center gap-3">
                  <Button asChild>
                    <Link href="/creator/opportunities">{t('dashboard.recommended.browse')}</Link>
                  </Button>
                </div>
              }
            />
          ) : (
            /* items-stretch keeps the two cards in a row the same height. */
            <div className="grid items-stretch gap-4 md:grid-cols-2">
              {recommended.slice(0, 4).map((campaign: Campaign) => (
                <CampaignCard
                  key={campaign._id}
                  campaign={campaign}
                  href={`/creator/opportunities/${campaign._id}`}
                />
              ))}
            </div>
          )}
        </section>

        {/* ------------------------------- Sidebar ------------------------------ */}
        <div className="min-w-0 space-y-4">
          <Card className="p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h2 className="font-display text-lg font-semibold">{t('dashboard.applications')}</h2>
              <Link
                href="/creator/applications"
                className="text-sm font-medium text-primary hover:underline"
              >
                {t('common.viewAll')}
              </Link>
            </div>

            {recentApplications.length === 0 ? (
              <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                {t('dashboard.applications.empty')}
              </p>
            ) : (
              <ul className="mt-4 space-y-3">
                {recentApplications.slice(0, 4).map((application) => {
                  const campaign =
                    typeof application.campaignId === 'object' ? application.campaignId : null;
                  return (
                    <li
                      key={application._id}
                      className="flex items-start justify-between gap-3 border-b border-line pb-3 last:border-0 last:pb-0"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-ink">
                          {campaign?.title ?? ''}
                        </p>
                        <p className="text-xs text-ink-muted">
                          {relativeTime(application.submittedAt)}
                        </p>
                      </div>
                      <Badge
                        tone={
                          application.status === 'CONTENT_APPROVED'
                            ? 'success'
                            : application.status === 'REJECTED'
                              ? 'neutral'
                              : application.status === 'APPROVED'
                                ? 'primary'
                                : 'outline'
                        }
                        className="shrink-0"
                      >
                        {t(`status.${application.status}` as 'status.PENDING')}
                      </Badge>
                    </li>
                  );
                })}
              </ul>
            )}
          </Card>

          <Card className="border-primary/20 bg-primary-soft/40 p-5">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-white text-primary">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </span>
            <h2 className="mt-3.5 font-display text-lg font-semibold">{t('dashboard.coach.title')}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{t('dashboard.coach.body')}</p>
            <Button asChild variant="secondary" className="mt-4 w-full">
              <Link href="/creator/coach">{t('dashboard.coach.cta')}</Link>
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
