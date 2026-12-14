'use client';

import * as React from 'react';
import Link from 'next/link';
import { Sparkles } from 'lucide-react';
import { PageHeader } from '@/components/app-shell';
import { AISourceNotice } from '@/components/ai-notice';
import { Badge, Button, Card, ErrorState, Field, Input, Textarea } from '@/components/ui';
import { useAction } from '@/hooks/useApi';
import { api } from '@/lib/api';
import type { AIResponse } from '@/types';
import { useI18n } from '@/lib/i18n';

interface BriefResult {
  campaignTitle: string;
  brief: string;
  targetAudience: string;
  contentTypes: string[];
  creatorSkills: string[];
  deliverables: string[];
  suggestedCTA: string;
  campaignIdeas: string[];
  budgetGuidance: string;
}

export default function BrandAssistantPage() {
  const { t } = useI18n();
  const [product, setProduct] = React.useState('');
  const [audience, setAudience] = React.useState('');
  const [objective, setObjective] = React.useState('');
  const [budget, setBudget] = React.useState('');
  const [result, setResult] = React.useState<AIResponse<BriefResult> | null>(null);

  const ask = useAction(
    (body: { product: string; audience: string; objective: string; budget?: number }) =>
      api<AIResponse<BriefResult>>('/api/ai/brand-assistant', { method: 'POST', body })
  );

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const response = await ask.run({
      product,
      audience,
      objective,
      budget: budget ? Number(budget) : undefined,
    });
    if (response) setResult(response);
  }

  return (
    <div className="container-page space-y-6 py-8">
      <PageHeader
        title={t('ai.assistant.title')}
        description={t('ai.assistant.subtitle')}
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr] lg:items-start">
        <Card className="p-5">
          <form onSubmit={onSubmit} className="space-y-4" noValidate>
            {ask.error && <ErrorState message={ask.error} />}

            <Field label={t('ai.assistant.product')} htmlFor="product" required error={ask.fieldErrors.product}>
              <Input
                id="product"
                required
                value={product}
                onChange={(e) => setProduct(e.target.value)}
                placeholder="Ready-to-cook regional breakfast kits"
              />
            </Field>

            <Field label={t('ai.assistant.audience')} htmlFor="audience" required error={ask.fieldErrors.audience}>
              <Textarea
                id="audience"
                rows={3}
                required
                value={audience}
                onChange={(e) => setAudience(e.target.value)}
                placeholder="Working women 24-40 living away from home in metros"
              />
            </Field>

            <Field
              label={t('ai.assistant.objective')}
              htmlFor="objective"
              required
              error={ask.fieldErrors.objective}
            >
              <Textarea
                id="objective"
                rows={3}
                required
                value={objective}
                onChange={(e) => setObjective(e.target.value)}
                placeholder="Get first-time buyers to try one kit and come back for a subscription"
              />
            </Field>

            <Field label={t('ai.assistant.budget')} htmlFor="budget" hint={t('ai.assistant.optional')}>
              <Input
                id="budget"
                type="number"
                min={0}
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                placeholder="10000"
              />
            </Field>

            <Button type="submit" size="lg" className="w-full" loading={ask.pending}>
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              {t('ai.assistant.write')}
            </Button>
          </form>
        </Card>

        <div>
          {!result ? (
            <Card className="p-8 text-center">
              <Sparkles className="mx-auto h-6 w-6 text-ink-muted" aria-hidden="true" />
              <h2 className="mt-3 font-display text-lg font-semibold">{t('ai.assistant.empty.title')}</h2>
              <p className="mx-auto mt-1.5 max-w-sm text-sm text-ink-muted">
                {t('ai.assistant.empty.body')}
              </p>
            </Card>
          ) : (
            <div className="space-y-5">
              <AISourceNotice fallback={result.fallback} />

              <Card className="p-5">
                <h2 className="font-display text-xl font-semibold">{result.data.campaignTitle}</h2>
                <p className="mt-3 leading-relaxed text-ink-soft">{result.data.brief}</p>

                <dl className="mt-5 space-y-4 border-t border-line pt-4">
                  <div>
                    <dt className="text-sm font-medium text-ink-muted">{t('ai.ideas.audience')}</dt>
                    <dd className="mt-0.5 text-ink-soft">{result.data.targetAudience}</dd>
                  </div>

                  <div>
                    <dt className="text-sm font-medium text-ink-muted">{t('ai.assistant.content')}</dt>
                    <dd className="mt-1.5 flex flex-wrap gap-1.5">
                      {result.data.contentTypes.map((type) => (
                        <Badge key={type} tone="info">
                          {type}
                        </Badge>
                      ))}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-sm font-medium text-ink-muted">{t('ai.assistant.skills')}</dt>
                    <dd className="mt-1.5 flex flex-wrap gap-1.5">
                      {result.data.creatorSkills.map((skill) => (
                        <Badge key={skill} tone="primary">
                          {skill}
                        </Badge>
                      ))}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-sm font-medium text-ink-muted">{t('ai.assistant.deliverables')}</dt>
                    <dd className="mt-1.5">
                      <ul className="space-y-1 text-ink-soft">
                        {result.data.deliverables.map((item) => (
                          <li key={item}>• {item}</li>
                        ))}
                      </ul>
                    </dd>
                  </div>

                  <div>
                    <dt className="text-sm font-medium text-ink-muted">{t('ai.assistant.cta')}</dt>
                    <dd className="mt-0.5 font-medium text-ink">{result.data.suggestedCTA}</dd>
                  </div>
                </dl>
              </Card>

              <Card className="p-5">
                <h2 className="font-display text-lg font-semibold">{t('ai.assistant.ideas')}</h2>
                <ul className="mt-3 space-y-2">
                  {result.data.campaignIdeas.map((idea) => (
                    <li key={idea} className="flex gap-2 text-ink-soft">
                      <span aria-hidden="true" className="text-primary">
                        •
                      </span>
                      {idea}
                    </li>
                  ))}
                </ul>
              </Card>

              <Card className="border-moss/25 bg-moss-soft/40 p-5">
                <h2 className="font-display text-lg font-semibold">{t('ai.assistant.guidance')}</h2>
                <p className="mt-2 leading-relaxed text-ink-soft">{result.data.budgetGuidance}</p>
              </Card>

              <Button asChild size="lg">
                <Link href="/brand/campaigns/new">{t('ai.assistant.create')}</Link>
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
