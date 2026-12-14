'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { ArrowLeft, Plus, X, Sparkles } from 'lucide-react';
import { PageHeader } from '@/components/app-shell';
import { AISourceNotice } from '@/components/ai-notice';
import { Badge, Button, Card, ErrorState, Field, Input, Select, Textarea } from '@/components/ui';
import { useAction } from '@/hooks/useApi';
import { api } from '@/lib/api';
import type { AIResponse, Campaign } from '@/types';
import { useI18n } from '@/lib/i18n';

const CATEGORIES = [
  'Beauty & Skincare',
  'Fashion',
  'Food & Beverage',
  'Education',
  'Sustainable Living',
  'Technology',
  'Health & Wellness',
  'Home & Living',
  'Finance',
  'Travel',
];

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

const PAYMENT_TYPES = [
  ['FIXED', 'Fixed payment', 'A set fee for the content.'],
  ['FIXED_PLUS_AFFILIATE', 'Fixed + commission', 'A fee plus a percentage of sales.'],
  ['AFFILIATE', 'Commission only', 'No fee, creators earn per sale.'],
  ['PERFORMANCE', 'Performance based', 'A small fee plus bonuses on results.'],
  ['LICENSING', 'Content licensing', 'Buying usage rights to existing content.'],
] as const;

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

function defaultDeadline() {
  const date = new Date();
  date.setDate(date.getDate() + 21);
  return date.toISOString().slice(0, 10);
}

export default function NewCampaignPage() {
  const { t } = useI18n();
  const router = useRouter();

  const [form, setForm] = React.useState({
    title: '',
    productName: '',
    description: '',
    objective: '',
    category: CATEGORIES[0],
    targetAudience: '',
    deadline: defaultDeadline(),
    budget: '2000',
    slots: '1',
    paymentType: 'FIXED_PLUS_AFFILIATE' as (typeof PAYMENT_TYPES)[number][0],
    affiliateCommission: '8',
    difficulty: 'Beginner',
    beginnerFriendly: true,
    licensingTerms: '',
    applicationRequirements: '',
  });

  const [deliverables, setDeliverables] = React.useState<string[]>([]);
  const [deliverableDraft, setDeliverableDraft] = React.useState('');
  const [requiredSkills, setRequiredSkills] = React.useState<string[]>([]);

  const [aiResult, setAiResult] = React.useState<AIResponse<BriefResult> | null>(null);

  const create = useAction((body: Record<string, unknown>) =>
    api<Campaign>('/api/brands/campaigns', { method: 'POST', body })
  );

  const assist = useAction((body: { product: string; audience: string; objective: string; budget?: number }) =>
    api<AIResponse<BriefResult>>('/api/ai/brand-assistant', { method: 'POST', body })
  );

  function set<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function addDeliverable() {
    const value = deliverableDraft.trim();
    if (!value) return;
    setDeliverables((list) => [...list, value]);
    setDeliverableDraft('');
  }

  async function runAssistant() {
    if (!form.productName || !form.targetAudience || !form.objective) {
      toast.error(t('campaign.new.fillAssistant'));
      return;
    }
    const response = await assist.run({
      product: form.productName,
      audience: form.targetAudience,
      objective: form.objective,
      budget: Number(form.budget) || undefined,
    });
    if (response) setAiResult(response);
  }

  /** Pull the AI draft into the form so the brand can edit it before publishing. */
  function applyDraft() {
    if (!aiResult) return;
    const draft = aiResult.data;
    setForm((f) => ({
      ...f,
      title: draft.campaignTitle || f.title,
      description: draft.brief || f.description,
      targetAudience: draft.targetAudience || f.targetAudience,
    }));
    if (draft.deliverables?.length) setDeliverables(draft.deliverables);
    if (draft.creatorSkills?.length) {
      setRequiredSkills(draft.creatorSkills.filter((skill) => SKILLS.includes(skill)));
    }
    toast.success(t('campaign.new.draftApplied'));
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();

    const result = await create.run({
      title: form.title,
      description: form.description,
      objective: form.objective || undefined,
      productName: form.productName,
      category: form.category,
      targetAudience: form.targetAudience,
      deliverables,
      requiredSkills,
      difficulty: form.difficulty,
      beginnerFriendly: form.beginnerFriendly,
      remote: true,
      deadline: form.deadline,
      budget: Number(form.budget),
      slots: Number(form.slots),
      paymentType: form.paymentType,
      affiliateCommission: Number(form.affiliateCommission),
      licensingTerms: form.licensingTerms || undefined,
      applicationRequirements: form.applicationRequirements || undefined,
      status: 'OPEN',
    });

    if (result) {
      toast.success(t('campaign.new.published'), { description: t('campaign.new.publishedBody') });
      router.push(`/brand/campaigns/${result._id}`);
    }
  }

  const paysCommission = ['FIXED_PLUS_AFFILIATE', 'AFFILIATE', 'PERFORMANCE'].includes(form.paymentType);

  return (
    <div className="container-page max-w-4xl space-y-6 py-8">
      <Link
        href="/brand/campaigns"
        className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        {t('brand.campaigns.title')}
      </Link>

      <PageHeader
        title={t('campaign.new.title')}
        description={t('campaign.new.subtitle')}
      />

      <form onSubmit={onSubmit} className="space-y-6" noValidate>
        {create.error && <ErrorState message={create.error} />}

        {/* ------------------------------ The basics ----------------------------- */}
        <Card className="space-y-5 p-5 sm:p-6">
          <h2 className="font-display text-lg font-semibold">{t('campaign.new.basics')}</h2>

          <Field label={t('campaign.new.product')} htmlFor="productName" required error={create.fieldErrors.productName}>
            <Input
              id="productName"
              required
              value={form.productName}
              onChange={(e) => set('productName', e.target.value)}
              placeholder={t('campaign.new.product')}
            />
          </Field>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label={t('campaign.new.category')} htmlFor="category" required>
              <Select
                id="category"
                value={form.category}
                onChange={(e) => set('category', e.target.value)}
              >
                {CATEGORIES.map((category) => (
                  <option key={category}>{category}</option>
                ))}
              </Select>
            </Field>

            <Field label={t('campaign.new.audience')} htmlFor="targetAudience" error={create.fieldErrors.targetAudience}>
              <Input
                id="targetAudience"
                value={form.targetAudience}
                onChange={(e) => set('targetAudience', e.target.value)}
                placeholder={t('campaign.new.audience')}
              />
            </Field>
          </div>

          <Field
            label={t('campaign.new.objective')}
            htmlFor="objective"
            hint={t('campaign.new.objectiveHint')}
          >
            <Input
              id="objective"
              value={form.objective}
              onChange={(e) => set('objective', e.target.value)}
              placeholder={t('campaign.new.objective')}
            />
          </Field>

          {/* AI assistant lives inside the form where it is actually useful. */}
          <div className="rounded-xl border border-sky/20 bg-sky-soft/50 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-medium text-ink">{t('campaign.new.assistTitle')}</h3>
                <p className="mt-0.5 text-sm text-ink-soft">
                  {t('campaign.new.assistBody')}
                </p>
              </div>
              <Button type="button" variant="secondary" onClick={runAssistant} loading={assist.pending}>
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                {t('campaign.new.assist')}
              </Button>
            </div>

            {assist.error && <ErrorState message={assist.error} className="mt-4" />}

            {aiResult && (
              <div className="mt-4 space-y-3">
                <AISourceNotice fallback={aiResult.fallback} />
                <Card className="p-4">
                  <h4 className="font-medium text-ink">{aiResult.data.campaignTitle}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{aiResult.data.brief}</p>

                  <p className="mt-3 text-sm">
                    <span className="text-ink-muted">{t('ai.assistant.cta')}: </span>
                    <span className="font-medium text-ink">{aiResult.data.suggestedCTA}</span>
                  </p>

                  {aiResult.data.campaignIdeas?.length > 0 && (
                    <>
                      <h5 className="mt-4 text-sm font-medium text-ink-muted">{t('ai.assistant.ideas')}</h5>
                      <ul className="mt-1.5 space-y-1">
                        {aiResult.data.campaignIdeas.map((idea) => (
                          <li key={idea} className="flex gap-2 text-sm text-ink-soft">
                            <span aria-hidden="true" className="text-sky">
                              •
                            </span>
                            {idea}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}

                  {aiResult.data.budgetGuidance && (
                    <p className="mt-4 rounded-lg bg-cream p-3 text-sm text-ink-soft">
                      {aiResult.data.budgetGuidance}
                    </p>
                  )}

                  <Button type="button" size="sm" className="mt-4" onClick={applyDraft}>
                    {t('campaign.new.applyDraft')}
                  </Button>
                </Card>
              </div>
            )}
          </div>
        </Card>

        {/* -------------------------------- Brief -------------------------------- */}
        <Card className="space-y-5 p-5 sm:p-6">
          <h2 className="font-display text-lg font-semibold">{t('campaign.new.brief')}</h2>

          <Field label="Campaign title" htmlFor="title" required error={create.fieldErrors.title}>
            <Input
              id="title"
              required
              value={form.title}
              onChange={(e) => set('title', e.target.value)}
              placeholder="30-second product reel for our vitamin C serum"
            />
          </Field>

          <Field
            label="Describe what you need"
            htmlFor="description"
            required
            hint="Be specific about the tone, what to mention, and anything creators must not claim."
            error={create.fieldErrors.description}
          >
            <Textarea
              id="description"
              rows={7}
              required
              value={form.description}
              onChange={(e) => set('description', e.target.value)}
            />
          </Field>

          <Field
            label="Deliverables"
            htmlFor="deliverable"
            required
            hint="What exactly should the creator hand over?"
            error={create.fieldErrors.deliverables}
          >
            <div className="flex gap-2">
              <Input
                id="deliverable"
                value={deliverableDraft}
                onChange={(e) => setDeliverableDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addDeliverable();
                  }
                }}
                placeholder="1 vertical video, 30 seconds, 9:16"
              />
              <Button type="button" variant="secondary" onClick={addDeliverable}>
                <Plus className="h-4 w-4" aria-hidden="true" />
                Add
              </Button>
            </div>

            {deliverables.length > 0 && (
              <ul className="mt-3 space-y-2">
                {deliverables.map((item, index) => (
                  <li
                    key={`${item}-${index}`}
                    className="flex items-center justify-between gap-3 rounded-lg bg-cream px-3.5 py-2.5 text-sm"
                  >
                    {item}
                    <button
                      type="button"
                      onClick={() => setDeliverables((list) => list.filter((_, i) => i !== index))}
                      className="text-ink-muted hover:text-primary"
                      aria-label={`Remove ${item}`}
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </Field>

          <fieldset>
            <legend className="mb-2 text-sm font-medium text-ink-soft">
              Skills a creator needs <span className="text-primary">*</span>
            </legend>
            <div className="flex flex-wrap gap-2">
              {SKILLS.map((skill) => {
                const selected = requiredSkills.includes(skill);
                return (
                  <button
                    key={skill}
                    type="button"
                    aria-pressed={selected}
                    onClick={() =>
                      setRequiredSkills((list) =>
                        selected ? list.filter((s) => s !== skill) : [...list, skill]
                      )
                    }
                    className={
                      selected
                        ? 'rounded-full border border-primary bg-primary px-3.5 py-2 text-sm text-white'
                        : 'rounded-full border border-line bg-white px-3.5 py-2 text-sm text-ink-soft hover:border-ink-muted/50'
                    }
                  >
                    {skill}
                  </button>
                );
              })}
            </div>
            {create.fieldErrors.requiredSkills && (
              <p role="alert" className="mt-2 text-sm text-primary">
                {create.fieldErrors.requiredSkills}
              </p>
            )}
          </fieldset>
        </Card>

        {/* ------------------------------ Payment -------------------------------- */}
        <Card className="space-y-5 p-5 sm:p-6">
          <h2 className="font-display text-lg font-semibold">Budget and payment</h2>

          <fieldset>
            <legend className="mb-2 text-sm font-medium text-ink-soft">How does this campaign pay?</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {PAYMENT_TYPES.map(([value, title, body]) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={form.paymentType === value}
                  onClick={() => set('paymentType', value)}
                  className={
                    form.paymentType === value
                      ? 'rounded-xl border border-primary bg-primary-soft p-4 text-left'
                      : 'rounded-xl border border-line bg-white p-4 text-left hover:border-ink-muted/40'
                  }
                >
                  <span className="block font-medium text-ink">{title}</span>
                  <span className="mt-0.5 block text-sm text-ink-muted">{body}</span>
                </button>
              ))}
            </div>
          </fieldset>

          <div className="grid gap-5 sm:grid-cols-3">
            <Field
              label="Total budget (₹)"
              htmlFor="budget"
              required
              hint="0 for commission-only"
              error={create.fieldErrors.budget}
            >
              <Input
                id="budget"
                type="number"
                min={0}
                required
                value={form.budget}
                onChange={(e) => set('budget', e.target.value)}
              />
            </Field>

            <Field label="How many creators?" htmlFor="slots" required>
              <Input
                id="slots"
                type="number"
                min={1}
                max={50}
                required
                value={form.slots}
                onChange={(e) => set('slots', e.target.value)}
              />
            </Field>

            {paysCommission && (
              <Field
                label="Commission (%)"
                htmlFor="affiliateCommission"
                required
                error={create.fieldErrors.affiliateCommission}
              >
                <Input
                  id="affiliateCommission"
                  type="number"
                  min={0}
                  max={100}
                  required
                  value={form.affiliateCommission}
                  onChange={(e) => set('affiliateCommission', e.target.value)}
                />
              </Field>
            )}
          </div>

          {Number(form.budget) > 0 && Number(form.slots) > 0 && (
            <p className="rounded-lg bg-cream p-3.5 text-sm text-ink-soft">
              Each creator receives about{' '}
              <strong className="text-ink">
                ₹{Math.round(Number(form.budget) / Number(form.slots)).toLocaleString('en-IN')}
              </strong>
              . SheEarn takes 10% of that as the platform fee, paid by you on top of the creator payout.
            </p>
          )}
        </Card>

        {/* ------------------------------- Details ------------------------------- */}
        <Card className="space-y-5 p-5 sm:p-6">
          <h2 className="font-display text-lg font-semibold">Timing and terms</h2>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Deadline" htmlFor="deadline" required error={create.fieldErrors.deadline}>
              <Input
                id="deadline"
                type="date"
                required
                value={form.deadline}
                onChange={(e) => set('deadline', e.target.value)}
              />
            </Field>

            <Field label="Difficulty" htmlFor="difficulty">
              <Select
                id="difficulty"
                value={form.difficulty}
                onChange={(e) => set('difficulty', e.target.value)}
              >
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </Select>
            </Field>
          </div>

          <label className="flex items-start gap-3 rounded-lg bg-cream p-4">
            <input
              type="checkbox"
              checked={form.beginnerFriendly}
              onChange={(e) => set('beginnerFriendly', e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-line text-primary focus:ring-primary"
            />
            <span>
              <span className="block text-sm font-medium text-ink">
                Open to creators without previous experience
              </span>
              <span className="block text-sm text-ink-muted">
                Marked &ldquo;beginner friendly&rdquo;. This visibly increases the number of applications
                you receive.
              </span>
            </span>
          </label>

          <Field
            label="How can you use the content?"
            htmlFor="licensingTerms"
            hint="Be explicit. Creators price paid advertising rights differently from organic use."
          >
            <Textarea
              id="licensingTerms"
              rows={3}
              value={form.licensingTerms}
              onChange={(e) => set('licensingTerms', e.target.value)}
              placeholder="Organic and paid use on our channels for 6 months. Creator keeps portfolio rights."
            />
          </Field>

          <Field
            label="What should creators include when applying?"
            htmlFor="applicationRequirements"
          >
            <Textarea
              id="applicationRequirements"
              rows={3}
              value={form.applicationRequirements}
              onChange={(e) => set('applicationRequirements', e.target.value)}
              placeholder="Tell us one specific idea in two or three sentences."
            />
          </Field>
        </Card>

        <div className="flex flex-wrap items-center gap-3">
          <Button type="submit" size="lg" loading={create.pending}>
            Publish campaign
          </Button>
          <Button asChild type="button" variant="ghost">
            <Link href="/brand/campaigns">Cancel</Link>
          </Button>
          {deliverables.length === 0 && <Badge tone="warn">Add at least one deliverable</Badge>}
          {requiredSkills.length === 0 && <Badge tone="warn">Pick at least one skill</Badge>}
        </div>
      </form>
    </div>
  );
}
