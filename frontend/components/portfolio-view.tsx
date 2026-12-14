'use client';

import Link from 'next/link';
import { Star, ShieldCheck, MapPin, ExternalLink, Briefcase, IndianRupee, TrendingUp, GraduationCap, Mail, Phone, Instagram, Linkedin, Youtube, Globe } from 'lucide-react';
import { Avatar, Badge, Card, ErrorState, Skeleton, EmptyState } from '@/components/ui';
import { CreatorScoreCard } from '@/components/creator-score';
import { ProofOfWork } from '@/components/proof-of-work';
import { useApi } from '@/hooks/useApi';
import { mediaUrl } from '@/lib/api';
import { inr, compactNumber, formatDate } from '@/lib/utils';
import { useI18n } from '@/lib/i18n';
import type { CreatorProfile, ScoreBreakdown, Application, Campaign } from '@/types';

const SOCIAL_LABELS: Record<string, string> = {
  instagram: 'Instagram',
  youtube: 'YouTube',
  linkedin: 'LinkedIn',
  website: 'Website',
};

interface PortfolioData {
  user: { _id: string; name: string; profileImage?: string; location?: string; createdAt: string } | null;
  profile: CreatorProfile;
  scoreBreakdown: ScoreBreakdown;
  completedWork: Application[];
  coursesCompleted: number;
}

/**
 * The creator portfolio.
 *
 * This is the page a brand opens to decide whether to hire someone, so it leads
 * with evidence - ratings, delivery record, sales driven - rather than with a
 * follower count.
 */
export function PortfolioView({ path, isOwner }: { path: string; isOwner?: boolean }) {
  const { data, loading, error, reload } = useApi<PortfolioData>(path);
  const { t } = useI18n();

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-32" />
        <Skeleton className="h-64" />
      </div>
    );
  }

  if (error || !data) {
    return <ErrorState message={error ?? t('state.error.generic')} onRetry={reload} />;
  }

  const { profile, user, scoreBreakdown, completedWork } = data;

  // One portfolio, two kinds: work the platform recorded, and work the creator added.
  const campaignWork = (profile.portfolioItems ?? []).filter((item) => item.kind !== 'PROOF_OF_WORK');
  const proofOfWork = (profile.portfolioItems ?? []).filter((item) => item.kind === 'PROOF_OF_WORK');
  const contact = profile.contactDetails;
  const contactLinks = [
    { key: 'instagram', label: t('profile.contact.instagram'), value: contact?.instagram, Icon: Instagram },
    { key: 'linkedin', label: t('profile.contact.linkedin'), value: contact?.linkedin, Icon: Linkedin },
    { key: 'youtube', label: t('profile.contact.youtube'), value: contact?.youtube, Icon: Youtube },
    { key: 'website', label: t('profile.contact.website'), value: contact?.website, Icon: Globe },
  ].filter((item) => item.value && /^https?:\/\//i.test(item.value));
  const hasContact = Boolean(contact?.email || contact?.phone || contact?.location || contactLinks.length);

  return (
    <div className="space-y-6">
      {/* ------------------------------- Header ------------------------------- */}
      <Card className="p-6">
        <div className="flex flex-wrap items-start gap-5">
          <Avatar name={user?.name} src={user?.profileImage} size="xl" />

          <div className="min-w-0 flex-1">
            <h1 className="flex flex-wrap items-center gap-2 font-display text-2xl font-semibold sm:text-3xl">
              {user?.name ?? 'Creator'}
              {profile.verified && (
                <ShieldCheck className="h-5 w-5 text-moss" aria-label="Verified creator" />
              )}
            </h1>

            <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-muted">
              <span>{t(`experience.${profile.experienceLevel}` as 'experience.BEGINNER')}</span>
              {user?.location && (
                <span className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {user.location}
                </span>
              )}
              {profile.ratingCount > 0 && (
                <span className="flex items-center gap-1">
                  <Star className="h-3.5 w-3.5 fill-clay text-clay" aria-hidden="true" />
                  {profile.rating.toFixed(1)} from {profile.ratingCount}{' '}
                  {profile.ratingCount === 1 ? 'brand' : 'brands'}
                </span>
              )}
              <Badge
                tone={
                  profile.availability === 'AVAILABLE'
                    ? 'success'
                    : profile.availability === 'BUSY'
                      ? 'warn'
                      : 'neutral'
                }
              >
                {profile.availability === 'AVAILABLE'
                  ? t('profile.availability.available')
                  : profile.availability === 'BUSY'
                    ? t('profile.availability.busy')
                    : t('profile.availability.unavailable')}
              </Badge>
            </p>

            {profile.bio && <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">{profile.bio}</p>}

            <div className="mt-4 flex flex-wrap gap-1.5">
              {profile.skills.map((skill) => (
                <Badge key={skill} tone="primary">
                  {skill}
                </Badge>
              ))}
            </div>

            {(profile.socialLinks?.instagram ||
              profile.socialLinks?.youtube ||
              profile.socialLinks?.website ||
              profile.socialLinks?.linkedin) && (
              <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                {Object.entries(profile.socialLinks)
                  .filter(([, value]) => value)
                  .map(([key, value]) => (
                    <li key={key} className="text-ink-muted">
                      {SOCIAL_LABELS[key] ?? key}:{' '}
                      {/* The handle keeps the creator's own casing. */}
                      <span className="text-ink">{value}</span>
                    </li>
                  ))}
              </ul>
            )}
          </div>
        </div>

        {/* Evidence, not vanity metrics. */}
        <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-line pt-5 sm:grid-cols-4">
          {[
            [Briefcase, t('portfolio.stats.campaigns'), String(profile.campaignsCompleted)],
            [IndianRupee, t('portfolio.stats.earned'), inr(profile.totalEarnings)],
            [TrendingUp, t('portfolio.stats.sales'), inr(profile.totalSalesGenerated)],
            [GraduationCap, t('portfolio.stats.courses'), String(data.coursesCompleted)],
          ].map(([Icon, label, value]) => {
            const IconComponent = Icon as typeof Briefcase;
            return (
              <div key={label as string}>
                <dt className="flex items-center gap-1.5 text-xs text-ink-muted">
                  <IconComponent className="h-3.5 w-3.5" aria-hidden="true" />
                  {label as string}
                </dt>
                <dd className="mt-1 font-display text-xl font-semibold text-ink">{value as string}</dd>
              </div>
            );
          })}
        </dl>
      </Card>

      {hasContact && (
        <Card className="p-5">
          <h2 className="font-display text-lg font-semibold">{t('profile.contact.title')}</h2>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm">
            {contact?.email && (
              <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-2 text-primary hover:underline">
                <Mail className="h-4 w-4" aria-hidden="true" />
                {contact.email}
              </a>
            )}
            {contact?.phone && (
              <a href={`tel:${contact.phone}`} className="inline-flex items-center gap-2 text-primary hover:underline">
                <Phone className="h-4 w-4" aria-hidden="true" />
                {contact.phone}
              </a>
            )}
            {contact?.location && (
              <span className="inline-flex items-center gap-2 text-ink-muted">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {contact.location}
              </span>
            )}
            {contactLinks.map(({ key, label, value, Icon }) => (
              <a key={key} href={value} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-primary hover:underline">
                <Icon className="h-4 w-4" aria-hidden="true" />
                {label}
              </a>
            ))}
          </div>
        </Card>
      )}

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div className="min-w-0 space-y-6">
          {/* ------------------------------- Work ------------------------------- */}
          <section aria-labelledby="work-heading">
            <h2 id="work-heading" className="font-display text-xl font-semibold">
              {t('portfolio.work')}
            </h2>

            {campaignWork.length === 0 ? (
              <EmptyState
                className="mt-4"
                title={isOwner ? t('portfolio.work.empty.owner') : t('portfolio.work.empty.public')}
              />
            ) : (
              <ul className="mt-4 grid items-stretch gap-4 sm:grid-cols-2">
                {campaignWork
                  .slice()
                  .reverse()
                  .map((item, index) => (
                    <li key={item._id ?? `${item.title}-${index}`}>
                      <Card className="flex h-full flex-col p-5">
                        {item.brandName && (
                          <p className="text-sm text-ink-muted">{item.brandName}</p>
                        )}
                        <h3 className="mt-0.5 font-display text-lg font-semibold leading-snug">
                          {item.title}
                        </h3>
                        {item.description && (
                          <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">
                            {item.description}
                          </p>
                        )}

                        {item.metrics?.views ? (
                          <dl className="mt-4 flex flex-wrap gap-x-5 gap-y-1 border-t border-line pt-3 text-sm">
                            <div className="flex gap-1.5">
                              <dt className="text-ink-muted">{t('metrics.views')}</dt>
                              <dd className="font-medium">{compactNumber(item.metrics.views)}</dd>
                            </div>
                            {item.metrics.conversions ? (
                              <div className="flex gap-1.5">
                                <dt className="text-ink-muted">{t('metrics.sales')}</dt>
                                <dd className="font-medium">{item.metrics.conversions}</dd>
                              </div>
                            ) : null}
                            {item.metrics.revenue ? (
                              <div className="flex gap-1.5">
                                <dt className="text-ink-muted">{t('metrics.value')}</dt>
                                <dd className="font-medium">{inr(item.metrics.revenue)}</dd>
                              </div>
                            ) : null}
                          </dl>
                        ) : null}

                        {item.mediaUrl && (
                          <a
                            href={mediaUrl(item.mediaUrl)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                          >
                            {t('portfolio.viewWork')}
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </Card>
                    </li>
                  ))}
              </ul>
            )}
          </section>

          {/* -------------------------- Proof of Work --------------------------- */}
          <ProofOfWork items={proofOfWork} isOwner={isOwner} onChanged={reload} />

          {/* ----------------------------- Feedback ----------------------------- */}
          {completedWork.some((work) => work.brandFeedback) && (
            <section aria-labelledby="feedback-heading">
              <h2 id="feedback-heading" className="font-display text-xl font-semibold">
                {t('portfolio.feedback')}
              </h2>
              <ul className="mt-4 space-y-3">
                {completedWork
                  .filter((work) => work.brandFeedback)
                  .map((work) => {
                    const campaign =
                      typeof work.campaignId === 'object' ? (work.campaignId as Campaign) : null;
                    const brandName =
                      campaign && typeof campaign.brandId === 'object'
                        ? (campaign.brandId as { companyName: string }).companyName
                        : 'A brand';
                    return (
                      <li key={work._id}>
                        <Card className="p-5">
                          <div className="flex items-center gap-1">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={
                                  i < (work.rating ?? 0)
                                    ? 'h-4 w-4 fill-clay text-clay'
                                    : 'h-4 w-4 text-line'
                                }
                                aria-hidden="true"
                              />
                            ))}
                            <span className="sr-only">{work.rating} out of 5</span>
                          </div>
                          <blockquote className="mt-3 leading-relaxed text-ink-soft">
                            &ldquo;{work.brandFeedback}&rdquo;
                          </blockquote>
                          <p className="mt-2.5 text-sm text-ink-muted">
                            {brandName}
                            {work.reviewedAt ? ` · ${formatDate(work.reviewedAt)}` : ''}
                          </p>
                        </Card>
                      </li>
                    );
                  })}
              </ul>
            </section>
          )}
        </div>

        {/* ------------------------------ Sidebar ------------------------------ */}
        <div className="min-w-0 space-y-6">
          <CreatorScoreCard breakdown={scoreBreakdown} />

          {isOwner && (
            <Card className="p-5">
              <h2 className="font-display text-lg font-semibold">{t('portfolio.share')}</h2>
              <p className="mt-1.5 text-sm text-ink-soft">
{t('portfolio.share.body')}
              </p>
              <Link
                href={`/creators/${profile._id}`}
                className="mt-3 inline-flex items-center gap-1 break-all text-sm text-primary hover:underline"
              >
                /creators/{profile._id}
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </Link>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
