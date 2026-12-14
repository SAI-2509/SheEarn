'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowRight, Upload } from 'lucide-react';
import { PageHeader } from '@/components/app-shell';
import { Badge, Button, Card, CardSkeleton, EmptyState, ErrorState } from '@/components/ui';
import { useApi } from '@/hooks/useApi';
import { mediaUrl } from '@/lib/api';
import { api } from '@/lib/api';
import { useI18n } from '@/lib/i18n';
import { inr, formatDate, relativeTime, LABELS, deadlineLabel } from '@/lib/utils';
import type { Application, Campaign, BrandProfile } from '@/types';

const TONE: Record<string, 'neutral' | 'primary' | 'success' | 'warn' | 'outline'> = {
  PENDING: 'outline',
  SHORTLISTED: 'warn',
  APPROVED: 'primary',
  SUBMITTED: 'warn',
  CONTENT_APPROVED: 'success',
  REJECTED: 'neutral',
};

export default function ApplicationsPage() {
  const { data, loading, error, reload } = useApi<Application[]>('/api/creators/applications');
  const { t } = useI18n();

  return (
    <div className="container-page space-y-6 py-8">
      <PageHeader
        title={t('applications.title')}
        description={t('applications.subtitle')}
      />

      {loading ? (
        <div className="space-y-4">
          {[0, 1, 2].map((i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={reload} />
      ) : !data?.length ? (
        <EmptyState
          title={t('applications.empty.title')}
          description={t('applications.empty.body')}
          action={
            <Button asChild>
              <Link href="/creator/opportunities">{t('applications.find')}</Link>
            </Button>
          }
        />
      ) : (
        <ul className="space-y-4">
          {data.map((application) => {
            const campaign =
              typeof application.campaignId === 'object' ? (application.campaignId as Campaign) : null;
            const brand =
              campaign && typeof campaign.brandId === 'object'
                ? (campaign.brandId as BrandProfile)
                : null;
            const needsSubmission = application.status === 'APPROVED';

            return (
              <li key={application._id}>
                <Card className="p-5">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-sm text-ink-muted">{brand?.companyName ?? 'Brand'}</p>
                      <h2 className="mt-0.5 font-display text-lg font-semibold leading-snug">
                        {campaign?.title ?? 'Campaign'}
                      </h2>
                      <p className="mt-1 text-sm text-ink-muted">
                        {t('applications.applied', { time: relativeTime(application.submittedAt) })}
                        {campaign?.deadline ? ` · ${deadlineLabel(campaign.deadline)}` : ''}
                      </p>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                      <Badge tone={TONE[application.status] ?? 'neutral'}>
                        {LABELS.applicationStatus[application.status]}
                      </Badge>
                      {application.agreedAmount ? (
                        <span className="font-display text-lg font-semibold">
                          {inr(application.agreedAmount)}
                        </span>
                      ) : campaign?.budget ? (
                        <span className="text-sm text-ink-muted">{inr(campaign.budget)} budget</span>
                      ) : null}
                    </div>
                  </div>

                  <p className="mt-4 line-clamp-2 text-sm leading-relaxed text-ink-soft">
                    {application.proposal}
                  </p>

                  {application.brandFeedback && (
                    <div className="mt-4 rounded-lg bg-cream p-3.5">
                      <p className="text-xs font-medium text-ink-muted">
                        {t('applications.feedback', { brand: brand?.companyName ?? 'the brand' })}
                      </p>
                      <p className="mt-1 text-sm text-ink-soft">{application.brandFeedback}</p>
                    </div>
                  )}

                  {application.submission && (
                    <p className="mt-4 text-sm text-ink-muted">
                      Content submitted {formatDate(application.submission.submittedAt)}
                      {(application.submission.contentUrl || application.submission.fileUrl) && (
                        <>
                          {' · '}
                          <a
                            href={application.submission.contentUrl ?? mediaUrl(application.submission.fileUrl)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary hover:underline"
                          >
                            {application.submission.contentUrl ? t('applications.viewContent') : t('applications.viewFile')}
                          </a>
                        </>
                      )}
                    </p>
                  )}

                  <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-line pt-4">
                    {needsSubmission ? (
                      <Button asChild>
                        <Link href={`/creator/applications/${application._id}/submit`}>
                          <Upload className="h-4 w-4" aria-hidden="true" />
                          {t('applications.submit')}
                        </Link>
                      </Button>
                    ) : application.status === 'CONTENT_APPROVED' ? (
                      <Button asChild variant="secondary">
                        <Link href="/creator/earnings">{t('applications.seeEarnings')}</Link>
                      </Button>
                    ) : null}

                    {campaign && (
                      <Link
                        href={`/creator/opportunities/${campaign._id}`}
                        className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                      >
                        {t('applications.viewBrief')}
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    )}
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
