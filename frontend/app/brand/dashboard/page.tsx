'use client';

import Link from 'next/link';
import {
  Megaphone,
  FileText,
  Users,
  IndianRupee,
  Plus,
  ArrowRight,
  Eye,
  ShoppingBag,
} from 'lucide-react';
import { PageHeader } from '@/components/app-shell';
import { StatCard } from '@/components/stat-card';
import { Avatar, Badge, Button, Card, EmptyState, ErrorState, Skeleton } from '@/components/ui';
import { useApi } from '@/hooks/useApi';
import { inr, compactNumber, relativeTime, deadlineLabel, LABELS } from '@/lib/utils';
import type { BrandDashboard, Campaign } from '@/types';

export default function BrandDashboardPage() {
  const { data, loading, error, reload } = useApi<BrandDashboard>('/api/brands/dashboard');

  if (loading) {
    return (
      <div className="container-page space-y-6 py-6 sm:py-8">
        <Skeleton className="h-9 w-64" />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
        <Skeleton className="h-64" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="container-page py-8">
        <ErrorState message={error ?? 'We could not load your dashboard.'} onRetry={reload} />
      </div>
    );
  }

  const { brand, stats, campaigns, recentApplications } = data;

  return (
    <div className="container-page space-y-6 py-6 sm:py-8">
      <PageHeader
        title={brand.companyName}
        description="Your campaigns, the creators applying to them, and how the content is performing."
        action={
          <Button asChild className="shrink-0">
            <Link href="/brand/campaigns/new">
              <Plus className="h-4 w-4" aria-hidden="true" />
              Create campaign
            </Link>
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Active campaigns"
          value={stats.activeCampaigns}
          hint={`${stats.totalCampaigns} total`}
          icon={Megaphone}
          tone="primary"
        />
        <StatCard
          label="Applications"
          value={stats.applications}
          hint={
            stats.pendingApplications > 0
              ? `${stats.pendingApplications} waiting for you`
              : 'All reviewed'
          }
          icon={FileText}
          tone="clay"
        />
        <StatCard
          label="Creators working with you"
          value={stats.creatorsWorkingWith}
          hint={`${stats.contentDelivered} ${stats.contentDelivered === 1 ? 'piece' : 'pieces'} delivered`}
          icon={Users}
          tone="sky"
        />
        <StatCard
          label="Spent"
          value={inr(stats.spent)}
          hint={`${inr(stats.budgetCommitted)} committed`}
          icon={IndianRupee}
          tone="moss"
        />
      </div>

      {(stats.views > 0 || stats.clicks > 0) && (
        <Card className="p-5">
          <h2 className="font-display text-lg font-semibold">What the content produced</h2>
          <dl className="mt-4 grid grid-cols-2 gap-5 sm:grid-cols-4">
            {[
              [Eye, 'Views', compactNumber(stats.views)],
              [Users, 'Clicks', compactNumber(stats.clicks)],
              [ShoppingBag, 'Sales', String(stats.conversions)],
              [IndianRupee, 'Sales value', inr(stats.salesGenerated)],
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

      <div className="grid items-start gap-6 lg:grid-cols-2">
        {/* ------------------------------ Campaigns ----------------------------- */}
        <section aria-labelledby="campaigns-heading" className="min-w-0">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h2 id="campaigns-heading" className="font-display text-xl font-semibold">
              Your campaigns
            </h2>
            <Link href="/brand/campaigns" className="text-sm font-medium text-primary hover:underline">
              See all
            </Link>
          </div>

          {campaigns.length === 0 ? (
            <EmptyState
              className="mt-4"
              title="No campaigns yet"
              description="Post what you need and creators will start applying. Most campaigns receive their first application within a day."
              action={
                <Button asChild>
                  <Link href="/brand/campaigns/new">Create your first campaign</Link>
                </Button>
              }
            />
          ) : (
            <ul className="mt-4 space-y-3">
              {campaigns.map((campaign: Campaign) => (
                <li key={campaign._id}>
                  <Card className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="truncate font-medium text-ink">
                          <Link
                            href={`/brand/campaigns/${campaign._id}`}
                            className="hover:text-primary"
                          >
                            {campaign.title}
                          </Link>
                        </h3>
                        <p className="mt-0.5 text-sm text-ink-muted">
                          {inr(campaign.budget)} · {deadlineLabel(campaign.deadline)}
                        </p>
                      </div>
                      <Badge
                        tone={
                          campaign.status === 'OPEN'
                            ? 'success'
                            : campaign.status === 'IN_PROGRESS'
                              ? 'warn'
                              : 'neutral'
                        }
                        className="shrink-0"
                      >
                        {campaign.status === 'IN_PROGRESS' ? 'In progress' : campaign.status.toLowerCase()}
                      </Badge>
                    </div>
                    <p className="mt-2.5 text-sm text-ink-muted">
                      {campaign.applicationCount}{' '}
                      {campaign.applicationCount === 1 ? 'application' : 'applications'}
                    </p>
                  </Card>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* ---------------------------- Applications ---------------------------- */}
        <section aria-labelledby="applications-heading" className="min-w-0">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h2 id="applications-heading" className="font-display text-xl font-semibold">
              Recent applications
            </h2>
            <Link
              href="/brand/applications"
              className="text-sm font-medium text-primary hover:underline"
            >
              Review all
            </Link>
          </div>

          {recentApplications.length === 0 ? (
            <EmptyState
              className="mt-4"
              title="No applications yet"
              description="Once your campaign is live, creator applications land here."
            />
          ) : (
            <ul className="mt-4 space-y-3">
              {recentApplications.map((application) => {
                const campaign =
                  typeof application.campaignId === 'object'
                    ? (application.campaignId as Campaign)
                    : null;
                return (
                  <li key={application._id}>
                    <Card className="p-4">
                      <div className="flex items-start gap-3">
                        <Avatar name={application.creatorUser?.name} size="sm" />
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-medium text-ink">
                            {application.creatorUser?.name ?? 'Creator'}
                          </p>
                          <p className="truncate text-sm text-ink-muted">
                            {campaign?.title ?? 'Campaign'}
                          </p>
                          <p className="mt-0.5 text-xs text-ink-muted">
                            {relativeTime(application.submittedAt)}
                          </p>
                        </div>
                        <Badge tone={application.status === 'PENDING' ? 'warn' : 'neutral'}>
                          {LABELS.applicationStatus[application.status]}
                        </Badge>
                      </div>
                      {campaign && (
                        <Link
                          href={`/brand/campaigns/${campaign._id}`}
                          className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                        >
                          Review
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      )}
                    </Card>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
