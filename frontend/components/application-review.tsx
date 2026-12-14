'use client';

import * as React from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import { Star, ShieldCheck, ExternalLink, Check, X, Bookmark, MapPin } from 'lucide-react';
import { Avatar, Badge, Button, Card, ErrorState, Textarea, Field, Select } from '@/components/ui';
import { useAction } from '@/hooks/useApi';
import { api } from '@/lib/api';
import { inr, relativeTime, LABELS } from '@/lib/utils';
import type { Application, CreatorProfile } from '@/types';

/**
 * One creator's application, with everything a brand needs to decide:
 * their proposal, their track record, and the actions to move them forward.
 */
export function ApplicationReviewCard({
  application,
  onChanged,
}: {
  application: Application;
  onChanged: () => void;
}) {
  const creator =
    typeof application.creatorId === 'object' ? (application.creatorId as CreatorProfile) : null;
  const user = application.creatorUser;

  const [feedback, setFeedback] = React.useState('');
  const [showFeedback, setShowFeedback] = React.useState(false);
  const [rating, setRating] = React.useState('5');

  const review = useAction((body: { status: string; feedback?: string }) =>
    api(`/api/brands/applications/${application._id}/review`, { method: 'PATCH', body })
  );

  const approveContent = useAction((body: { rating: number; feedback?: string }) =>
    api<{ payout: number; platformFee: number }>(
      `/api/brands/applications/${application._id}/approve-content`,
      { method: 'POST', body }
    )
  );

  async function decide(status: 'SHORTLISTED' | 'APPROVED' | 'REJECTED') {
    const result = await review.run({ status, feedback: feedback || undefined });
    if (result) {
      toast.success(
        status === 'APPROVED'
          ? `${user?.name ?? 'The creator'} has been selected`
          : status === 'SHORTLISTED'
            ? 'Shortlisted'
            : 'Application declined'
      );
      setFeedback('');
      setShowFeedback(false);
      onChanged();
    }
  }

  async function acceptContent() {
    const result = await approveContent.run({ rating: Number(rating), feedback: feedback || undefined });
    if (result) {
      toast.success('Content approved', {
        description: `${inr(result.payout)} released to ${user?.name ?? 'the creator'}.`,
      });
      setFeedback('');
      onChanged();
    }
  }

  const submitted = application.status === 'SUBMITTED';
  const decided = ['APPROVED', 'REJECTED', 'CONTENT_APPROVED'].includes(application.status);

  return (
    <Card className="p-5">
      {/* ------------------------------ Creator ------------------------------ */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex min-w-0 gap-3.5">
          <Avatar name={user?.name} src={user?.profileImage} size="lg" />
          <div className="min-w-0">
            <h3 className="flex flex-wrap items-center gap-2 font-display text-lg font-semibold">
              {user?.name ?? 'Creator'}
              {creator?.verified && (
                <ShieldCheck className="h-4 w-4 text-moss" aria-label="Verified creator" />
              )}
            </h3>

            <p className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-muted">
              {creator && <span>{LABELS.experience[creator.experienceLevel]}</span>}
              {user?.location && (
                <span className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {user.location}
                </span>
              )}
              {creator && creator.ratingCount > 0 && (
                <span className="flex items-center gap-1">
                  <Star className="h-3.5 w-3.5 fill-clay text-clay" aria-hidden="true" />
                  {creator.rating.toFixed(1)}/5 from {creator.ratingCount}
                </span>
              )}
              <span>Applied {relativeTime(application.submittedAt)}</span>
            </p>

            {creator && (
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {creator.skills.slice(0, 4).map((skill) => (
                  <Badge key={skill} tone="neutral">
                    {skill}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="text-right">
          <Badge
            tone={
              application.status === 'CONTENT_APPROVED'
                ? 'success'
                : application.status === 'APPROVED'
                  ? 'primary'
                  : application.status === 'SUBMITTED'
                    ? 'warn'
                    : application.status === 'SHORTLISTED'
                      ? 'warn'
                      : application.status === 'REJECTED'
                        ? 'neutral'
                        : 'outline'
            }
          >
            {LABELS.applicationStatus[application.status]}
          </Badge>
          {creator && (
            <p className="mt-2 text-sm text-ink-muted">
              Creator score{' '}
              <span className="font-display text-lg font-semibold text-ink">
                {creator.creatorScore}
              </span>
              /100
            </p>
          )}
        </div>
      </div>

      {/* --------------------------- Track record ---------------------------- */}
      {creator && (
        <dl className="mt-5 grid grid-cols-2 gap-4 rounded-lg bg-cream p-4 sm:grid-cols-4">
          {[
            ['Campaigns done', String(creator.campaignsCompleted)],
            ['On-time delivery', creator.campaignsCompleted > 0
              ? `${Math.round((creator.onTimeDeliveries / creator.campaignsCompleted) * 100)}%`
              : 'No history'],
            ['Sales driven', inr(creator.totalSalesGenerated)],
            ['Followers', creator.followers.toLocaleString('en-IN')],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="text-xs text-ink-muted">{label}</dt>
              <dd className="mt-0.5 font-medium text-ink">{value}</dd>
            </div>
          ))}
        </dl>
      )}

      {/* ----------------------------- Proposal ------------------------------ */}
      <div className="mt-5">
        <h4 className="text-sm font-medium text-ink-muted">Their proposal</h4>
        <p className="mt-1.5 leading-relaxed text-ink-soft">{application.proposal}</p>
      </div>

      {/* ---------------------------- Submission ----------------------------- */}
      {application.submission && (
        <div className="mt-5 rounded-lg border border-line p-4">
          <h4 className="text-sm font-medium text-ink">Submitted content</h4>
          {application.submission.creativeConcept && (
            <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
              {application.submission.creativeConcept}
            </p>
          )}
          <div className="mt-3 flex flex-wrap gap-3">
            {application.submission.contentUrl && (
              <a
                href={application.submission.contentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
              >
                Open content link
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
            {application.submission.fileUrl && (
              <a
                href={application.submission.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
              >
                Open uploaded file
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      )}

      {application.brandFeedback && (
        <div className="mt-4 rounded-lg bg-cream p-3.5">
          <p className="text-xs font-medium text-ink-muted">Your feedback</p>
          <p className="mt-1 text-sm text-ink-soft">{application.brandFeedback}</p>
        </div>
      )}

      {(review.error || approveContent.error) && (
        <ErrorState message={(review.error ?? approveContent.error)!} className="mt-4" />
      )}

      {/* ------------------------------ Actions ------------------------------ */}
      <div className="mt-5 border-t border-line pt-4">
        {showFeedback && (
          <Field
            label="Message to the creator"
            htmlFor={`feedback-${application._id}`}
            hint="Optional, but a line of feedback goes a long way - especially on a decline."
          >
            <Textarea
              id={`feedback-${application._id}`}
              rows={3}
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
            />
          </Field>
        )}

        <div className="mt-3 flex flex-wrap items-center gap-2.5">
          {creator && (
            <Button asChild variant="secondary" size="sm">
              <Link href={`/creators/${creator._id}`} target="_blank">
                View portfolio
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </Button>
          )}

          {submitted ? (
            <>
              <div className="flex items-center gap-2">
                <label htmlFor={`rating-${application._id}`} className="text-sm text-ink-muted">
                  Rate the work
                </label>
                <Select
                  id={`rating-${application._id}`}
                  value={rating}
                  onChange={(e) => setRating(e.target.value)}
                  className="h-9 w-auto"
                >
                  {[5, 4, 3, 2, 1].map((n) => (
                    <option key={n} value={n}>
                      {n} star{n > 1 ? 's' : ''}
                    </option>
                  ))}
                </Select>
              </div>
              <Button size="sm" onClick={acceptContent} loading={approveContent.pending}>
                <Check className="h-4 w-4" aria-hidden="true" />
                Approve content and pay
              </Button>
            </>
          ) : !decided ? (
            <>
              <Button size="sm" onClick={() => decide('APPROVED')} loading={review.pending}>
                <Check className="h-4 w-4" aria-hidden="true" />
                Select this creator
              </Button>
              {application.status !== 'SHORTLISTED' && (
                <Button variant="secondary" size="sm" onClick={() => decide('SHORTLISTED')}>
                  <Bookmark className="h-4 w-4" aria-hidden="true" />
                  Shortlist
                </Button>
              )}
              <Button variant="danger" size="sm" onClick={() => decide('REJECTED')}>
                <X className="h-4 w-4" aria-hidden="true" />
                Decline
              </Button>
              <button
                type="button"
                onClick={() => setShowFeedback((v) => !v)}
                className="text-sm text-ink-muted hover:text-primary"
              >
                {showFeedback ? 'Hide message' : 'Add a message'}
              </button>
            </>
          ) : (
            <p className="text-sm text-ink-muted">
              {application.status === 'CONTENT_APPROVED'
                ? 'Content approved and payment released.'
                : application.status === 'APPROVED'
                  ? 'Selected. Waiting for them to submit content.'
                  : 'You declined this application.'}
            </p>
          )}
        </div>
      </div>
    </Card>
  );
}
