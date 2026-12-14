'use client';

import * as React from 'react';
import Link from 'next/link';
import { PageHeader } from '@/components/app-shell';
import { ApplicationReviewCard } from '@/components/application-review';
import { Button, CardSkeleton, EmptyState, ErrorState } from '@/components/ui';
import { useApi } from '@/hooks/useApi';
import { cn } from '@/lib/utils';
import type { Application, Campaign } from '@/types';
import { useI18n } from '@/lib/i18n';

const FILTERS = [
  ['ALL', 'All'],
  ['PENDING', 'Waiting for review'],
  ['SHORTLISTED', 'Shortlisted'],
  ['SUBMITTED', 'Content to review'],
  ['APPROVED', 'Selected'],
  ['CONTENT_APPROVED', 'Completed'],
] as const;

export default function BrandApplicationsPage() {
  const { t } = useI18n();
  const { data, loading, error, reload } = useApi<Application[]>('/api/brands/applications');
  const [filter, setFilter] = React.useState<string>('PENDING');

  const applications = data ?? [];
  const visible = filter === 'ALL' ? applications : applications.filter((a) => a.status === filter);

  const counts = applications.reduce<Record<string, number>>((acc, a) => {
    acc[a.status] = (acc[a.status] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <div className="container-page space-y-6 py-8">
      <PageHeader
        title={t('brand.applications.title')}
        description={t('brand.applications.subtitle')}
      />

      <div role="tablist" aria-label="Filter applications" className="flex flex-wrap gap-2">
        {FILTERS.map(([value, label]) => {
          const count = value === 'ALL' ? applications.length : (counts[value] ?? 0);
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

      {loading ? (
        <div className="space-y-4">
          {[0, 1, 2].map((i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={reload} />
      ) : visible.length === 0 ? (
        <EmptyState
          title={applications.length === 0 ? 'No applications yet' : 'Nothing in this group'}
          description={
            applications.length === 0
              ? 'Post a campaign and creators will start applying, usually within a day.'
              : 'Try another filter to see the rest.'
          }
          action={
            applications.length === 0 ? (
              <Button asChild>
                <Link href="/brand/campaigns/new">Create a campaign</Link>
              </Button>
            ) : undefined
          }
        />
      ) : (
        <ul className="space-y-4">
          {visible.map((application) => {
            const campaign =
              typeof application.campaignId === 'object' ? (application.campaignId as Campaign) : null;
            return (
              <li key={application._id}>
                {campaign && (
                  <p className="mb-2 text-sm text-ink-muted">
                    For{' '}
                    <Link
                      href={`/brand/campaigns/${campaign._id}`}
                      className="font-medium text-primary hover:underline"
                    >
                      {campaign.title}
                    </Link>
                  </p>
                )}
                <ApplicationReviewCard application={application} onChanged={reload} />
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
