'use client';

import * as React from 'react';
import Link from 'next/link';
import { Sparkles, Lightbulb, Target, ArrowRight, Wand2 } from 'lucide-react';
import { PageHeader } from '@/components/app-shell';
import { AISourceNotice } from '@/components/ai-notice';
import { CampaignCard } from '@/components/campaign-card';
import {
  Badge,
  Button,
  Card,
  ErrorState,
  Field,
  Input,
  Textarea,
  Select,
} from '@/components/ui';
import { useAction } from '@/hooks/useApi';
import { api } from '@/lib/api';
import type { AIResponse, Campaign } from '@/types';
import { useI18n } from '@/lib/i18n';

interface CoachResult {
  summary: string;
  earningPaths: {
    title: string;
    description: string;
    estimatedMonthlyIncome: string;
    timeToFirstIncome: string;
  }[];
  skillsToLearn: { skill: string; why: string }[];
  contentIdeas: string[];
  nextSteps: string[];
}

interface IdeasResult {
  ideas: {
    title: string;
    hook: string;
    concept: string;
    structure: string[];
    caption: string;
    cta: string;
  }[];
  tips: string[];
}

interface MatchResult {
  recommendations: {
    campaignId: string;
    title: string;
    whyItFits: string;
    pitchOpener: string;
    priority: 'HIGH' | 'MEDIUM' | 'LOW';
    campaign: Campaign | null;
  }[];
  advice: string;
}

const TABS = [
  { id: 'coach', labelKey: 'ai.coach.career', icon: Target },
  { id: 'ideas', labelKey: 'ai.coach.ideas', icon: Lightbulb },
  { id: 'match', labelKey: 'ai.coach.match', icon: Wand2 },
] as const;

export default function CoachPage() {
  const { t } = useI18n();
  const [tab, setTab] = React.useState<(typeof TABS)[number]['id']>('coach');

  return (
    <div className="container-page space-y-6 py-8">
      <PageHeader
        title={t('ai.coach.title')}
        description={t('ai.coach.subtitle')}
      />

      <div role="tablist" aria-label={t('ai.coach.tools')} className="flex flex-wrap gap-2">
        {TABS.map((item) => (
          <button
            key={item.id}
            role="tab"
            aria-selected={tab === item.id}
            onClick={() => setTab(item.id)}
            className={
              tab === item.id
                ? 'inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white'
                : 'inline-flex items-center gap-2 rounded-lg border border-line bg-white px-4 py-2.5 text-sm text-ink-soft hover:border-ink-muted/40'
            }
          >
            <item.icon className="h-4 w-4" aria-hidden="true" />
            {t(item.labelKey)}
          </button>
        ))}
      </div>

      {tab === 'coach' && <CareerCoach />}
      {tab === 'ideas' && <ContentIdeas />}
      {tab === 'match' && <CampaignMatching />}
    </div>
  );
}

/* ------------------------------ Career coach ------------------------------ */

function CareerCoach() {
  const { t } = useI18n();
  const [message, setMessage] = React.useState('');
  const [hours, setHours] = React.useState('3');
  const [result, setResult] = React.useState<AIResponse<CoachResult> | null>(null);

  const ask = useAction((body: { message: string; hoursPerDay: number }) =>
    api<AIResponse<CoachResult>>('/api/ai/creator-coach', { method: 'POST', body })
  );

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const response = await ask.run({ message, hoursPerDay: Number(hours) });
    if (response) setResult(response);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr] lg:items-start">
      <Card className="p-5">
        <h2 className="font-display text-lg font-semibold">{t('ai.coach.about')}</h2>
        <form onSubmit={onSubmit} className="mt-4 space-y-4" noValidate>
          {ask.error && <ErrorState message={ask.error} />}

          <Field
            label={t('ai.coach.aboutLabel')}
            htmlFor="message"
            required
            hint={t('ai.coach.aboutHint')}
            error={ask.fieldErrors.message}
          >
            <Textarea
              id="message"
              rows={5}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={t('ai.coach.aboutPlaceholder')}
            />
          </Field>

          <Field label={t('ai.coach.hours')} htmlFor="hours">
            <Select id="hours" value={hours} onChange={(e) => setHours(e.target.value)}>
              {['1', '2', '3', '4', '6', '8'].map((h) => (
                <option key={h} value={h}>
                  {h} {h === '1' ? t('ai.coach.hour') : t('ai.coach.hoursPlural')}
                </option>
              ))}
            </Select>
          </Field>

          <Button type="submit" size="lg" className="w-full" loading={ask.pending}>
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            {t('ai.coach.getPlan')}
          </Button>
        </form>
      </Card>

      <div>
        {!result ? (
          <Card className="p-8 text-center">
            <Sparkles className="mx-auto h-6 w-6 text-ink-muted" aria-hidden="true" />
            <h2 className="mt-3 font-display text-lg font-semibold">{t('ai.coach.planHere')}</h2>
            <p className="mx-auto mt-1.5 max-w-sm text-sm text-ink-muted">
              {t('ai.coach.planBody')}
            </p>
          </Card>
        ) : (
          <div className="space-y-5">
            <AISourceNotice fallback={result.fallback} />

            <Card className="p-5">
              <h2 className="font-display text-lg font-semibold">{t('ai.coach.short')}</h2>
              <p className="mt-2 leading-relaxed text-ink-soft">{result.data.summary}</p>
            </Card>

            <section aria-labelledby="paths-heading">
              <h2 id="paths-heading" className="font-display text-lg font-semibold">
                {t('ai.coach.earn')}
              </h2>
              <ul className="mt-3 space-y-3">
                {result.data.earningPaths.map((path) => (
                  <li key={path.title}>
                    <Card className="p-5">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <h3 className="font-semibold text-ink">{path.title}</h3>
                        <Badge tone="success">{path.estimatedMonthlyIncome} / month</Badge>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-ink-soft">{path.description}</p>
                      <p className="mt-2.5 text-sm text-ink-muted">
                        {t('ai.coach.firstIncome', { time: path.timeToFirstIncome })}
                      </p>
                    </Card>
                  </li>
                ))}
              </ul>
            </section>

            <div className="grid gap-5 sm:grid-cols-2">
              <Card className="p-5">
                <h2 className="font-display text-lg font-semibold">{t('ai.coach.skills')}</h2>
                <ul className="mt-3 space-y-3">
                  {result.data.skillsToLearn.map((item) => (
                    <li key={item.skill}>
                      <p className="text-sm font-medium text-ink">{item.skill}</p>
                      <p className="text-sm text-ink-muted">{item.why}</p>
                    </li>
                  ))}
                </ul>
                <Button asChild variant="secondary" size="sm" className="mt-4">
                  <Link href="/creator/learn">{t('ai.coach.browse')}</Link>
                </Button>
              </Card>

              <Card className="p-5">
                <h2 className="font-display text-lg font-semibold">{t('ai.coach.week')}</h2>
                <ul className="mt-3 space-y-2">
                  {result.data.contentIdeas.map((idea) => (
                    <li key={idea} className="flex gap-2 text-sm text-ink-soft">
                      <span aria-hidden="true" className="text-primary">
                        •
                      </span>
                      {idea}
                    </li>
                  ))}
                </ul>
              </Card>
            </div>

            <Card className="border-primary/20 bg-primary-soft/40 p-5">
              <h2 className="font-display text-lg font-semibold">{t('ai.coach.next')}</h2>
              <ol className="mt-3 space-y-2">
                {result.data.nextSteps.map((step, index) => (
                  <li key={step} className="flex gap-2.5 text-sm text-ink-soft">
                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary text-[11px] font-semibold text-white">
                      {index + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------ Content ideas ----------------------------- */

function ContentIdeas() {
  const { t } = useI18n();
  const [product, setProduct] = React.useState('');
  const [audience, setAudience] = React.useState('');
  const [contentType, setContentType] = React.useState('short-form vertical video');
  const [result, setResult] = React.useState<AIResponse<IdeasResult> | null>(null);

  const ask = useAction((body: { product: string; audience: string; contentType: string }) =>
    api<AIResponse<IdeasResult>>('/api/ai/content-ideas', { method: 'POST', body })
  );

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const response = await ask.run({ product, audience, contentType });
    if (response) setResult(response);
  }

  return (
    <div className="space-y-6">
      <Card className="p-5">
        <h2 className="font-display text-lg font-semibold">{t('ai.ideas.about')}</h2>
        <form onSubmit={onSubmit} className="mt-4 grid gap-4 sm:grid-cols-3" noValidate>
          <Field label={t('ai.ideas.product')} htmlFor="product" required error={ask.fieldErrors.product}>
            <Input
              id="product"
              required
              value={product}
              onChange={(e) => setProduct(e.target.value)}
              placeholder="Vitamin C face serum"
            />
          </Field>
          <Field label={t('ai.ideas.audience')} htmlFor="audience" required error={ask.fieldErrors.audience}>
            <Input
              id="audience"
              required
              value={audience}
              onChange={(e) => setAudience(e.target.value)}
              placeholder="College students"
            />
          </Field>
          <Field label={t('ai.ideas.type')} htmlFor="contentType">
            <Select
              id="contentType"
              value={contentType}
              onChange={(e) => setContentType(e.target.value)}
            >
              <option>short-form vertical video</option>
              <option>photo carousel</option>
              <option>long-form video</option>
              <option>written caption</option>
            </Select>
          </Field>

          <div className="sm:col-span-3">
            {ask.error && <ErrorState message={ask.error} className="mb-4" />}
            <Button type="submit" size="lg" loading={ask.pending}>
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              {t('ai.ideas.generate')}
            </Button>
          </div>
        </form>
      </Card>

      {result && (
        <div className="space-y-5">
          <AISourceNotice fallback={result.fallback} />

          <ul className="grid gap-4 lg:grid-cols-2">
            {result.data.ideas.map((idea, index) => (
              <li key={idea.title}>
                <Card className="h-full p-5">
                  <Badge tone="primary">Idea {index + 1}</Badge>
                  <h3 className="mt-3 font-display text-lg font-semibold">{idea.title}</h3>

                  <div className="mt-4 rounded-lg bg-cream p-3.5">
                    <p className="text-xs font-medium uppercase tracking-wide text-ink-muted">
                      Say this in the first 3 seconds
                    </p>
                    <p className="mt-1 font-medium text-ink">&ldquo;{idea.hook}&rdquo;</p>
                  </div>

                  <p className="mt-3.5 text-sm leading-relaxed text-ink-soft">{idea.concept}</p>

                  {idea.structure?.length > 0 && (
                    <ol className="mt-3.5 space-y-1.5">
                      {idea.structure.map((shot, i) => (
                        <li key={shot} className="flex gap-2 text-sm text-ink-soft">
                          <span className="text-ink-muted">{i + 1}.</span>
                          {shot}
                        </li>
                      ))}
                    </ol>
                  )}

                  <div className="mt-4 space-y-2 border-t border-line pt-3.5 text-sm">
                    <p>
                      <span className="text-ink-muted">Caption: </span>
                      <span className="text-ink-soft">{idea.caption}</span>
                    </p>
                    <p>
                      <span className="text-ink-muted">Call to action: </span>
                      <span className="font-medium text-primary">{idea.cta}</span>
                    </p>
                  </div>
                </Card>
              </li>
            ))}
          </ul>

          {result.data.tips?.length > 0 && (
            <Card className="p-5">
              <h2 className="font-display text-lg font-semibold">Filming tips</h2>
              <ul className="mt-3 space-y-2">
                {result.data.tips.map((tip) => (
                  <li key={tip} className="flex gap-2 text-sm text-ink-soft">
                    <span aria-hidden="true" className="text-primary">
                      •
                    </span>
                    {tip}
                  </li>
                ))}
              </ul>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}

/* ---------------------------- Campaign matching --------------------------- */

function CampaignMatching() {
  const [result, setResult] = React.useState<AIResponse<MatchResult> | null>(null);
  const ask = useAction(() => api<AIResponse<MatchResult>>('/api/ai/campaign-match', { method: 'POST' }));

  async function run() {
    const response = await ask.run(undefined);
    if (response) setResult(response);
  }

  return (
    <div className="space-y-6">
      <Card className="p-5">
        <h2 className="font-display text-lg font-semibold">Which opportunity should I apply to?</h2>
        <p className="mt-1.5 text-ink-soft">
          The coach looks at your skills, experience and past results against every open opportunity,
          then tells you which ones to prioritise and how to open your pitch.
        </p>
        {ask.error && <ErrorState message={ask.error} className="mt-4" />}
        <Button size="lg" className="mt-4" onClick={run} loading={ask.pending}>
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          Find my best matches
        </Button>
      </Card>

      {result && (
        <div className="space-y-5">
          <AISourceNotice fallback={result.fallback} />

          {result.data.advice && (
            <Card className="border-primary/20 bg-primary-soft/40 p-5">
              <h2 className="font-display text-lg font-semibold">Advice</h2>
              <p className="mt-2 leading-relaxed text-ink-soft">{result.data.advice}</p>
            </Card>
          )}

          <ul className="space-y-5">
            {result.data.recommendations.map((rec) => (
              <li key={rec.campaignId} className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge
                    tone={rec.priority === 'HIGH' ? 'success' : rec.priority === 'MEDIUM' ? 'warn' : 'neutral'}
                  >
                    {rec.priority === 'HIGH'
                      ? 'Apply to this one first'
                      : rec.priority === 'MEDIUM'
                        ? 'Worth applying to'
                        : 'A stretch'}
                  </Badge>
                </div>

                {rec.campaign && (
                  <CampaignCard
                    campaign={rec.campaign}
                    href={`/creator/opportunities/${rec.campaignId}`}
                  />
                )}

                <Card className="p-5">
                  <h3 className="text-sm font-medium text-ink-muted">Why it fits you</h3>
                  <p className="mt-1 text-ink-soft">{rec.whyItFits}</p>

                  <h3 className="mt-4 text-sm font-medium text-ink-muted">
                    An opening line you could use
                  </h3>
                  <p className="mt-1 rounded-lg bg-cream p-3.5 italic text-ink">
                    &ldquo;{rec.pitchOpener}&rdquo;
                  </p>

                  <Link
                    href={`/creator/opportunities/${rec.campaignId}`}
                    className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                  >
                    Open this opportunity
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
