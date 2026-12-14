'use client';

import * as React from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { CampaignCard } from './campaign-card';
import { Button, Card, CardSkeleton, EmptyState, ErrorState, Input, Select, Badge } from './ui';
import { api, apiList, ApiError } from '@/lib/api';
import { cn } from '@/lib/utils';
import { useI18n } from '@/lib/i18n';
import type { Campaign } from '@/types';

interface Facets {
  categories: string[];
  skills: string[];
  paymentTypes: string[];
}

const PAYMENT_LABELS: Record<string, string> = {
  FIXED: 'Fixed payment',
  AFFILIATE: 'Commission only',
  PERFORMANCE: 'Performance based',
  FIXED_PLUS_AFFILIATE: 'Fixed + commission',
  LICENSING: 'Content licensing',
};

const TOGGLES = [
  ['beginnerFriendly', 'Beginner friendly'],
  ['affiliateAvailable', 'Pays commission'],
  ['performanceBased', 'Performance based'],
  ['remote', 'Remote'],
] as const;

type ToggleKey = (typeof TOGGLES)[number][0];

/**
 * Shared opportunity discovery, used signed-out on /opportunities and inside
 * the creator app. When a creator is signed in the API adds a match score, so
 * the same component quietly becomes personalised.
 */
export function OpportunitiesBrowser({ hrefBase }: { hrefBase: string }) {
  const { t } = useI18n();
  const [campaigns, setCampaigns] = React.useState<Campaign[]>([]);
  const [facets, setFacets] = React.useState<Facets | null>(null);
  const [total, setTotal] = React.useState(0);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [showFilters, setShowFilters] = React.useState(false);

  const [q, setQ] = React.useState('');
  const [category, setCategory] = React.useState('');
  const [skill, setSkill] = React.useState('');
  const [paymentType, setPaymentType] = React.useState('');
  const [minBudget, setMinBudget] = React.useState('');
  const [deadlineWithinDays, setDeadlineWithinDays] = React.useState('');
  const [sort, setSort] = React.useState('match');
  const [toggles, setToggles] = React.useState<Record<ToggleKey, boolean>>({
    beginnerFriendly: false,
    affiliateAvailable: false,
    performanceBased: false,
    remote: false,
  });

  // Filter options come from the data, so the UI never invents categories
  // or skills that no open campaign actually uses.
  React.useEffect(() => {
    api<Facets>('/api/campaigns/facets')
      .then(setFacets)
      .catch(() => undefined);
  }, []);

  const activeCount =
    Object.values(toggles).filter(Boolean).length +
    [category, skill, paymentType, minBudget, deadlineWithinDays].filter(Boolean).length;

  const load = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await apiList<Campaign>('/api/campaigns', {
        query: {
          q: q || undefined,
          category: category || undefined,
          skill: skill || undefined,
          paymentType: paymentType || undefined,
          minBudget: minBudget || undefined,
          deadlineWithinDays: deadlineWithinDays || undefined,
          sort,
          limit: 24,
          ...Object.fromEntries(
            Object.entries(toggles)
              .filter(([, on]) => on)
              .map(([key]) => [key, 'true'])
          ),
        },
      });
      setCampaigns(result.data);
      setTotal(result.meta.total);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'We could not load opportunities.');
    } finally {
      setLoading(false);
    }
  }, [q, category, skill, paymentType, minBudget, deadlineWithinDays, sort, toggles]);

  // Debounced so typing in search does not fire a request per keystroke.
  React.useEffect(() => {
    const timer = setTimeout(() => void load(), 250);
    return () => clearTimeout(timer);
  }, [load]);

  function clearAll() {
    setCategory('');
    setSkill('');
    setPaymentType('');
    setMinBudget('');
    setDeadlineWithinDays('');
    setToggles({
      beginnerFriendly: false,
      affiliateAvailable: false,
      performanceBased: false,
      remote: false,
    });
  }

  return (
    <div className="space-y-6">
      {/* ------------------------------ Controls ------------------------------ */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-56 flex-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
            aria-hidden="true"
          />
          <label htmlFor="opportunity-search" className="sr-only">
            Search opportunities
          </label>
          <Input
            id="opportunity-search"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t('opportunities.search')}
            className="pl-9"
          />
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="sort" className="sr-only">
            {t('opportunities.sort')}
          </label>
          <Select
            id="sort"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="w-auto min-w-40"
          >
            <option value="match">{t('opportunities.bestMatch')}</option>
            <option value="newest">{t('opportunities.newest')}</option>
            <option value="budget">{t('opportunities.budget')}</option>
            <option value="deadline">{t('opportunities.deadline')}</option>
          </Select>

          <Button
            variant="secondary"
            onClick={() => setShowFilters((v) => !v)}
            aria-expanded={showFilters}
            className="lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            {t('opportunities.filters')}
            {activeCount > 0 && <Badge tone="primary">{activeCount}</Badge>}
          </Button>
        </div>
      </div>

      <div className={cn('grid gap-6 lg:grid-cols-[15rem_1fr]')}>
        {/* ------------------------------ Filters ----------------------------- */}
        <aside className={cn('lg:block', showFilters ? 'block' : 'hidden')}>
          <Card className="p-4 lg:sticky lg:top-24">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold">Filters</h2>
              {activeCount > 0 && (
                <button
                  type="button"
                  onClick={clearAll}
                  className="flex items-center gap-1 text-xs text-primary hover:underline"
                >
                  <X className="h-3 w-3" aria-hidden="true" />
                  {t('opportunities.clear')}
                </button>
              )}
            </div>

            <fieldset className="mt-4">
              <legend className="mb-2 text-xs font-medium uppercase tracking-wide text-ink-muted">
                {t('opportunities.showMe')}
              </legend>
              <div className="space-y-2">
                {TOGGLES.map(([key, label]) => (
                  <label key={key} className="flex items-center gap-2.5 text-sm text-ink-soft">
                    <input
                      type="checkbox"
                      checked={toggles[key]}
                      onChange={(e) => setToggles((t) => ({ ...t, [key]: e.target.checked }))}
                      className="h-4 w-4 rounded border-line text-primary focus:ring-primary"
                    />
                    {label}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="mt-5 space-y-4">
              <div>
                <label htmlFor="filter-category" className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-ink-muted">
                  {t('opportunities.category')}
                </label>
                <Select
                  id="filter-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="">{t('opportunities.allCategories')}</option>
                  {facets?.categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </Select>
              </div>

              <div>
                <label htmlFor="filter-skill" className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-ink-muted">
                  {t('opportunities.skill')}
                </label>
                <Select id="filter-skill" value={skill} onChange={(e) => setSkill(e.target.value)}>
                  <option value="">{t('opportunities.anySkill')}</option>
                  {facets?.skills.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </Select>
              </div>

              <div>
                <label htmlFor="filter-payment" className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-ink-muted">
                  {t('opportunities.payment')}
                </label>
                <Select
                  id="filter-payment"
                  value={paymentType}
                  onChange={(e) => setPaymentType(e.target.value)}
                >
                  <option value="">{t('opportunities.anyPayment')}</option>
                  {(facets?.paymentTypes ?? []).map((p) => (
                    <option key={p} value={p}>
                      {PAYMENT_LABELS[p] ?? p}
                    </option>
                  ))}
                </Select>
              </div>

              <div>
                <label htmlFor="filter-budget" className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-ink-muted">
                  {t('opportunities.budgetFilter')}
                </label>
                <Select
                  id="filter-budget"
                  value={minBudget}
                  onChange={(e) => setMinBudget(e.target.value)}
                >
                  <option value="">{t('opportunities.anyBudget')}</option>
                  <option value="1000">₹1,000 and up</option>
                  <option value="2500">₹2,500 and up</option>
                  <option value="5000">₹5,000 and up</option>
                </Select>
              </div>

              <div>
                <label htmlFor="filter-deadline" className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-ink-muted">
                  {t('opportunities.deadlineFilter')}
                </label>
                <Select
                  id="filter-deadline"
                  value={deadlineWithinDays}
                  onChange={(e) => setDeadlineWithinDays(e.target.value)}
                >
                  <option value="">{t('opportunities.anyDeadline')}</option>
                  <option value="7">Within a week</option>
                  <option value="14">Within 2 weeks</option>
                  <option value="30">Within a month</option>
                </Select>
              </div>
            </div>
          </Card>
        </aside>

        {/* ------------------------------ Results ----------------------------- */}
        <div>
          <p className="mb-4 text-sm text-ink-muted" aria-live="polite">
            {loading
              ? 'Loading opportunities...'
              : `${total} ${total === 1 ? 'opportunity' : 'opportunities'} open`}
          </p>

          {error ? (
            <ErrorState message={error} onRetry={() => void load()} />
          ) : loading ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {[0, 1, 2, 3].map((i) => (
                <CardSkeleton key={i} />
              ))}
            </div>
          ) : campaigns.length === 0 ? (
            <EmptyState
              title="No opportunities match your filters yet"
              description="Try clearing a filter or two, or learning a new skill to open up more work."
              action={
                activeCount > 0 ? (
                  <Button variant="secondary" onClick={clearAll}>
                    Clear filters
                  </Button>
                ) : undefined
              }
            />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {campaigns.map((campaign) => (
                <CampaignCard
                  key={campaign._id}
                  campaign={campaign}
                  href={`${hrefBase}/${campaign._id}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
