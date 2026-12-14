'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import {
  ArrowLeft,
  Clock,
  MapPin,
  ShieldCheck,
  Users,
  Check,
  FileText,
  Send,
  Eye,
  IndianRupee,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  ErrorState,
  Field,
  Skeleton,
  Textarea,
} from '@/components/ui';
import { useApi, useAction } from '@/hooks/useApi';
import { api } from '@/lib/api';
import { inr, deadlineLabel, formatDate, LABELS } from '@/lib/utils';
import { useAuth } from '@/lib/auth';
import type { Campaign, BrandProfile, Application, MatchResult } from '@/types';
import { useI18n, type TranslationKey } from '@/lib/i18n';

type CampaignDetail = Campaign & {
  match: MatchResult | null;
  existingApplication: Pick<Application, 'status' | 'submittedAt' | '_id'> | null;
};

const NEXT_STEPS = [
  { icon: Send, labelKey: 'opportunity.stepSubmit', bodyKey: 'opportunity.stepSubmitBody' },
  { icon: Eye, labelKey: 'opportunity.stepReview', bodyKey: 'opportunity.stepReviewBody' },
  { icon: Check, labelKey: 'opportunity.stepApproved', bodyKey: 'opportunity.stepApprovedBody' },
  { icon: FileText, labelKey: 'opportunity.stepDeliver', bodyKey: 'opportunity.stepDeliverBody' },
  { icon: IndianRupee, labelKey: 'opportunity.stepEarn', bodyKey: 'opportunity.stepEarnBody' },
];

export function CampaignDetail({ id, backHref }: { id: string; backHref: string }) {
  const { t } = useI18n();
  const { data, loading, error, reload } = useApi<CampaignDetail>(`/api/campaigns/${id}`);
  const { user } = useAuth();
  const router = useRouter();

  const [proposal, setProposal] = React.useState('');
  const [showForm, setShowForm] = React.useState(false);

  const apply = useAction((body: { proposal: string }) =>
    api<Application>(`/api/campaigns/${id}/apply`, { method: 'POST', body })
  );

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-10 w-3/4" />
        <Skeleton className="h-64" />
      </div>
    );
  }

  if (error || !data) {
    return <ErrorState message={error ?? t('opportunity.loadError')} onRetry={reload} />;
  }

  const brand = typeof data.brandId === 'object' ? (data.brandId as BrandProfile) : null;
  const isCreator = user?.role === 'CREATOR';
  const applied = !!data.existingApplication;
  const closed = data.status !== 'OPEN' || new Date(data.deadline) < new Date();

  async function submitApplication(event: React.FormEvent) {
    event.preventDefault();
    const result = await apply.run({ proposal });
    if (result) {
      toast.success(t('opportunity.applicationSent'), {
        description: t('opportunity.applicationSentBody'),
      });
      router.push('/creator/applications');
    }
  }

  return (
    <div className="space-y-6">
      <Link
        href={backHref}
        className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        {t('opportunity.back')}
      </Link>

      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr] lg:items-start">
        {/* ------------------------------- Main ------------------------------- */}
        <div className="space-y-6">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="outline">{data.category}</Badge>
              {data.beginnerFriendly && <Badge tone="success">{t('opportunity.beginner')}</Badge>}
              <Badge tone="neutral">{data.difficulty}</Badge>
              {data.match && (
                <Badge tone={data.match.score >= 75 ? 'success' : 'neutral'}>
                  {t('opportunity.match', { score: data.match.score })}
                </Badge>
              )}
            </div>

            <h1 className="mt-3 font-display text-3xl font-semibold leading-tight">{data.title}</h1>

            {brand && (
              <div className="mt-4 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="grid h-11 w-11 place-items-center rounded-lg bg-clay-soft font-semibold text-clay"
                >
                  {brand.companyName.slice(0, 2).toUpperCase()}
                </span>
                <div>
                  <p className="flex items-center gap-1.5 font-medium text-ink">
                    {brand.companyName}
                    {brand.verified && (
                      <ShieldCheck className="h-4 w-4 text-moss" aria-label={t('opportunity.verified')} />
                    )}
                  </p>
                  <p className="text-sm text-ink-muted">
                    {brand.industry}
                    {brand.location ? ` · ${brand.location}` : ''}
                  </p>
                </div>
              </div>
            )}

            {data.match?.reasons?.length ? (
              <ul className="mt-4 space-y-1.5">
                {data.match.reasons.map((reason) => (
                  <li key={reason} className="flex items-start gap-2 text-sm text-moss">
                    <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    {reason}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <Card className="p-5 sm:p-6">
            <h2 className="font-display text-xl font-semibold">{t('opportunity.about')}</h2>

            <dl className="mt-4 space-y-4">
              <div>
                <dt className="text-sm font-medium text-ink-muted">{t('opportunity.product')}</dt>
                <dd className="mt-0.5 text-ink">{data.productName}</dd>
              </div>

              {data.objective && (
                <div>
                  <dt className="text-sm font-medium text-ink-muted">{t('opportunity.objective')}</dt>
                  <dd className="mt-0.5 text-ink">{data.objective}</dd>
                </div>
              )}

              <div>
                <dt className="text-sm font-medium text-ink-muted">{t('opportunity.brief')}</dt>
                <dd className="mt-1 whitespace-pre-line leading-relaxed text-ink-soft">
                  {data.description}
                </dd>
              </div>

              {data.targetAudience && (
                <div>
                  <dt className="text-sm font-medium text-ink-muted">{t('opportunity.audience')}</dt>
                  <dd className="mt-0.5 text-ink-soft">{data.targetAudience}</dd>
                </div>
              )}

              <div>
                <dt className="text-sm font-medium text-ink-muted">{t('opportunity.deliver')}</dt>
                <dd className="mt-2">
                  <ul className="space-y-1.5">
                    {data.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-ink-soft">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-moss" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>

              <div>
                <dt className="text-sm font-medium text-ink-muted">{t('opportunity.skills')}</dt>
                <dd className="mt-2 flex flex-wrap gap-1.5">
                  {data.requiredSkills.map((skill) => (
                    <Badge key={skill} tone="neutral">
                      {skill}
                    </Badge>
                  ))}
                </dd>
              </div>

              {data.licensingTerms && (
                <div>
                  <dt className="text-sm font-medium text-ink-muted">{t('opportunity.usage')}</dt>
                  <dd className="mt-0.5 leading-relaxed text-ink-soft">{data.licensingTerms}</dd>
                </div>
              )}

              {data.applicationRequirements && (
                <div className="rounded-lg bg-cream p-4">
                  <dt className="text-sm font-medium text-ink">{t('opportunity.requirements')}</dt>
                  <dd className="mt-1 leading-relaxed text-ink-soft">{data.applicationRequirements}</dd>
                </div>
              )}
            </dl>
          </Card>

          {/* ------------------------- Application form ------------------------- */}
          {isCreator && !applied && !closed && (
            <Card id="apply" className="p-5 sm:p-6">
              <h2 className="font-display text-xl font-semibold">{t('opportunity.applyTitle')}</h2>
              <p className="mt-1.5 text-ink-soft">
                {t('opportunity.applyBody')}
              </p>

              {showForm ? (
                <form onSubmit={submitApplication} className="mt-5 space-y-4" noValidate>
                  {apply.error && <ErrorState message={apply.error} />}

                  <Field
                    label={t('opportunity.proposal')}
                    htmlFor="proposal"
                    required
                    hint={t('opportunity.proposalHint')}
                    error={apply.fieldErrors.proposal}
                  >
                    <Textarea
                      id="proposal"
                      rows={7}
                      required
                      minLength={30}
                      value={proposal}
                      onChange={(e) => setProposal(e.target.value)}
                      placeholder={t('opportunity.proposalPlaceholder')}
                      aria-invalid={!!apply.fieldErrors.proposal}
                    />
                  </Field>

                  <p className="text-sm text-ink-muted" aria-live="polite">
                    {t('opportunity.characters', { count: proposal.length })} {proposal.length < 30 && t('opportunity.minimum')}
                  </p>

                  <div className="flex flex-wrap gap-3">
                    <Button type="submit" size="lg" loading={apply.pending} disabled={proposal.length < 30}>
                      {t('opportunity.send')}
                    </Button>
                    <Button type="button" variant="ghost" onClick={() => setShowForm(false)}>
                      {t('common.cancel')}
                    </Button>
                  </div>
                </form>
              ) : (
                <Button size="lg" className="mt-5" onClick={() => setShowForm(true)}>
                  {t('opportunity.apply')}
                </Button>
              )}

              {/* What happens next - removes the biggest source of hesitation. */}
              <div className="mt-7 border-t border-line pt-5">
                <h3 className="text-sm font-medium text-ink-muted">{t('opportunity.next')}</h3>
                <ol className="mt-3 grid gap-3 sm:grid-cols-5">
                  {NEXT_STEPS.map((step, index) => (
                    <li key={step.labelKey} className="flex gap-3 sm:block">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-cream text-ink-soft">
                        <step.icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="sm:mt-2 sm:block">
                        <span className="block text-sm font-medium text-ink">
                          {index + 1}. {t(step.labelKey as TranslationKey)}
                        </span>
                        <span className="block text-xs text-ink-muted">{t(step.bodyKey as TranslationKey)}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </Card>
          )}

          {isCreator && applied && (
            <Card className="border-moss/30 bg-moss-soft/50 p-5">
              <h2 className="font-display text-lg font-semibold">{t('opportunity.applied')}</h2>
              <p className="mt-1.5 text-ink-soft">
                Status: {LABELS.applicationStatus[data.existingApplication!.status]}
              </p>
              <Button asChild variant="secondary" className="mt-4">
                <Link href="/creator/applications">{t('opportunity.seeApplications')}</Link>
              </Button>
            </Card>
          )}

          {!user && (
            <Card className="border-primary/20 bg-primary-soft/40 p-5">
              <h2 className="font-display text-lg font-semibold">{t('opportunity.wantApply')}</h2>
              <p className="mt-1.5 text-ink-soft">
                {t('opportunity.accountBody')}
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Button asChild>
                  <Link href="/register">{t('opportunity.createAccount')}</Link>
                </Button>
                <Button asChild variant="secondary">
                  <Link href={`/login?next=/creator/opportunities/${id}`}>{t('auth.signIn')}</Link>
                </Button>
              </div>
            </Card>
          )}

          {closed && (
            <Card className="p-5">
              <h2 className="font-display text-lg font-semibold">{t('opportunity.closed')}</h2>
              <p className="mt-1.5 text-ink-soft">
                {t('opportunity.closedBody')}
              </p>
              <Button asChild variant="secondary" className="mt-4">
                <Link href={backHref}>{t('opportunity.browseOpen')}</Link>
              </Button>
            </Card>
          )}
        </div>

        {/* ------------------------------ Sidebar ----------------------------- */}
        <div className="space-y-4 lg:sticky lg:top-24">
          <Card className="p-5">
            <h2 className="text-sm font-medium text-ink-muted">{t('opportunity.earn')}</h2>

            <p className="mt-2 font-display text-3xl font-semibold">
              {data.budget > 0 ? inr(data.budget) : t('opportunity.commissionOnly')}
            </p>
            {data.budget > 0 && data.slots > 1 && (
              <p className="text-sm text-ink-muted">
                {t('opportunity.totalBudget', { slots: data.slots, amount: inr(Math.round(data.budget / data.slots)) })}
              </p>
            )}

            {data.affiliateCommission > 0 && (
              <p className="mt-3 rounded-lg bg-moss-soft px-3 py-2.5 text-sm font-medium text-moss">
                {t('opportunity.commissionSale', { rate: data.affiliateCommission })}
              </p>
            )}

            <dl className="mt-5 space-y-3 border-t border-line pt-4 text-sm">
              <div className="flex items-center justify-between gap-3">
                <dt className="text-ink-muted">{t('opportunity.howPays')}</dt>
                <dd className="font-medium text-ink">{LABELS.paymentType[data.paymentType]}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="flex items-center gap-1.5 text-ink-muted">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  {t('campaign.detail.deadline')}
                </dt>
                <dd className="font-medium text-ink">{formatDate(data.deadline)}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-ink-muted">{t('opportunity.timeLeft')}</dt>
                <dd className="font-medium text-ink">{deadlineLabel(data.deadline)}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="flex items-center gap-1.5 text-ink-muted">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  {t('opportunity.location')}
                </dt>
                <dd className="font-medium text-ink">{data.remote ? t('opportunity.remote') : t('opportunity.onLocation')}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="flex items-center gap-1.5 text-ink-muted">
                  <Users className="h-4 w-4" aria-hidden="true" />
                  {t('campaign.detail.applications')}
                </dt>
                <dd className="font-medium text-ink">{data.applicationCount}</dd>
              </div>
            </dl>

            {isCreator && !applied && !closed && (
              <Button asChild size="lg" className="mt-5 w-full">
                <a href="#apply">{t('opportunity.apply')}</a>
              </Button>
            )}
          </Card>

          {brand?.description && (
            <Card className="p-5">
              <h2 className="text-sm font-medium text-ink-muted">{t('opportunity.aboutBrand', { brand: brand.companyName })}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{brand.description}</p>
              {brand.website && (
                <p className="mt-3 truncate text-sm">
                  <a
                    href={brand.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    {brand.website.replace(/^https?:\/\//, '')}
                  </a>
                </p>
              )}
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
