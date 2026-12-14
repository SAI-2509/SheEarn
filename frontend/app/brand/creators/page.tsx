'use client';

import * as React from 'react';
import Link from 'next/link';
import { Star, ShieldCheck, ExternalLink, MapPin } from 'lucide-react';
import { PageHeader } from '@/components/app-shell';
import { Avatar, Badge, Card, CardSkeleton, EmptyState, ErrorState, Select } from '@/components/ui';
import { useApi } from '@/hooks/useApi';
import { inr, LABELS } from '@/lib/utils';
import type { CreatorProfile } from '@/types';
import { useI18n } from '@/lib/i18n';

type CreatorRow = CreatorProfile & {
  user: { _id: string; name: string; profileImage?: string; location?: string } | null;
};

const SKILLS = [
  'Video Editing',
  'Graphic Design',
  'Photography',
  'Writing',
  'Social Media',
  'Marketing',
  'Illustration',
  'Animation',
  'Voiceover',
  'Content Creation',
];

export default function BrandCreatorsPage() {
  const { t } = useI18n();
  const [skill, setSkill] = React.useState('');
  const path = skill ? `/api/brands/creators?skill=${encodeURIComponent(skill)}` : '/api/brands/creators';
  const { data, loading, error, reload } = useApi<CreatorRow[]>(path);

  return (
    <div className="container-page space-y-6 py-8">
      <PageHeader
        title={t('brand.creators.title')}
        description={t('brand.creators.subtitle')}
        action={
          <div className="w-56">
            <label htmlFor="skill" className="sr-only">
              {t('brand.creators.allSkills')}
            </label>
            <Select id="skill" value={skill} onChange={(e) => setSkill(e.target.value)}>
              <option value="">{t('brand.creators.allSkills')}</option>
              {SKILLS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </Select>
          </div>
        }
      />

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={reload} />
      ) : !data?.length ? (
        <EmptyState
          title={t('brand.creators.empty.title')}
          description={t('brand.campaigns.empty.body')}
        />
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((creator) => (
            <li key={creator._id}>
              <Card className="flex h-full flex-col p-5">
                <div className="flex items-start gap-3">
                  <Avatar name={creator.user?.name} src={creator.user?.profileImage} size="md" />
                  <div className="min-w-0 flex-1">
                    <h2 className="flex items-center gap-1.5 truncate font-medium text-ink">
                      {creator.user?.name ?? 'Creator'}
                      {creator.verified && (
                        <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-moss" aria-label="Verified" />
                      )}
                    </h2>
                    <p className="truncate text-sm text-ink-muted">
                      {LABELS.experience[creator.experienceLevel]}
                    </p>
                  </div>
                  <span className="shrink-0 text-right">
                    <span className="block font-display text-xl font-semibold leading-none">
                      {creator.creatorScore}
                    </span>
                    <span className="block text-xs text-ink-muted">score</span>
                  </span>
                </div>

                {creator.user?.location && (
                  <p className="mt-3 flex items-center gap-1.5 text-sm text-ink-muted">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {creator.user.location}
                  </p>
                )}

                {creator.bio && (
                  <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-ink-soft">
                    {creator.bio}
                  </p>
                )}

                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {creator.skills.slice(0, 3).map((s) => (
                    <Badge key={s} tone="neutral">
                      {s}
                    </Badge>
                  ))}
                </div>

                <dl className="mt-4 grid grid-cols-3 gap-3 border-t border-line pt-3.5 text-sm">
                  <div>
                    <dt className="text-xs text-ink-muted">Campaigns</dt>
                    <dd className="font-medium">{creator.campaignsCompleted}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-ink-muted">Rating</dt>
                    <dd className="flex items-center gap-1 font-medium">
                      {creator.ratingCount > 0 ? (
                        <>
                          <Star className="h-3.5 w-3.5 fill-clay text-clay" aria-hidden="true" />
                          {creator.rating.toFixed(1)}
                        </>
                      ) : (
                        <span className="text-ink-muted">New</span>
                      )}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-ink-muted">Sales driven</dt>
                    <dd className="font-medium">{inr(creator.totalSalesGenerated)}</dd>
                  </div>
                </dl>

                <Link
                  href={`/creators/${creator._id}`}
                  target="_blank"
                  className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                >
                  View portfolio
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
