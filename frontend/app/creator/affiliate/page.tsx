'use client';

import * as React from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import { Copy, MousePointerClick, ShoppingBag, IndianRupee, TrendingUp, Check } from 'lucide-react';
import { PageHeader } from '@/components/app-shell';
import { StatCard } from '@/components/stat-card';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  ErrorState,
  Select,
  Skeleton,
} from '@/components/ui';
import { useApi, useAction } from '@/hooks/useApi';
import { api, API_BASE_URL } from '@/lib/api';
import { inr, compactNumber } from '@/lib/utils';
import type { AffiliateLink, Campaign, Application, BrandProfile } from '@/types';
import { useI18n } from '@/lib/i18n';

interface AffiliateData {
  links: AffiliateLink[];
  totals: { clicks: number; conversions: number; revenue: number; commission: number };
  conversionRate: number;
  simulated: boolean;
}

export default function AffiliatePage() {
  const { t } = useI18n();
  const { data, loading, error, reload } = useApi<AffiliateData>('/api/creators/affiliate');
  const { data: applications } = useApi<Application[]>('/api/creators/applications');
  const [copied, setCopied] = React.useState<string | null>(null);
  const [selectedCampaign, setSelectedCampaign] = React.useState('');

  const generate = useAction((body: { campaignId: string }) =>
    api<AffiliateLink>('/api/creators/affiliate', { method: 'POST', body })
  );

  // A creator can only create a link for a campaign she was actually selected for.
  const eligible = React.useMemo(() => {
    const existing = new Set(
      (data?.links ?? []).map((l) =>
        typeof l.campaignId === 'object' ? (l.campaignId as Campaign)._id : String(l.campaignId)
      )
    );
    return (applications ?? [])
      .filter((a) => ['APPROVED', 'SUBMITTED', 'CONTENT_APPROVED'].includes(a.status))
      .map((a) => (typeof a.campaignId === 'object' ? (a.campaignId as Campaign) : null))
      .filter((c): c is Campaign => !!c && c.affiliateCommission > 0 && !existing.has(c._id));
  }, [applications, data?.links]);

  async function copyLink(code: string) {
    const url = `${API_BASE_URL}/r/${code}`;
    await navigator.clipboard.writeText(url);
    setCopied(code);
    toast.success(t('creator.affiliate.copied'), { description: url });
    setTimeout(() => setCopied(null), 2000);
  }

  async function onGenerate() {
    if (!selectedCampaign) return;
    const result = await generate.run({ campaignId: selectedCampaign });
    if (result) {
      toast.success(`${t('creator.affiliate.generate')}: ${result.uniqueCode}`);
      setSelectedCampaign('');
      reload();
    }
  }


  if (loading) {
    return (
      <div className="container-page space-y-6 py-8">
        <Skeleton className="h-9 w-52" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="container-page py-8">
        <ErrorState message={error ?? t('state.error.generic')} onRetry={reload} />
      </div>
    );
  }

  return (
    <div className="container-page space-y-6 py-8">
      <PageHeader
        title={t('creator.affiliate.title')}
        description={t('creator.affiliate.subtitle')}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label={t('creator.affiliate.clicks')}
          value={compactNumber(data.totals.clicks)}
          icon={MousePointerClick}
          tone="sky"
        />
        <StatCard
          label={t('creator.affiliate.sales')}
          value={data.totals.conversions}
          hint={`${data.conversionRate.toFixed(1)}% of clicks converted`}
          icon={ShoppingBag}
          tone="clay"
        />
        <StatCard
          label={t('creator.affiliate.salesValue')}
          value={inr(data.totals.revenue)}
          hint="Revenue you drove for brands"
          icon={TrendingUp}
          tone="moss"
        />
        <StatCard
          label={t('creator.affiliate.commission')}
          value={inr(data.totals.commission)}
          icon={IndianRupee}
          tone="primary"
        />
      </div>

      {/* ---------------------------- Generate a link ---------------------------- */}
      {eligible.length > 0 && (
        <Card className="p-5">
          <h2 className="font-display text-lg font-semibold">{t('creator.affiliate.new')}</h2>
          <p className="mt-1.5 text-sm text-ink-soft">
            {t('creator.affiliate.newBody')}
          </p>
          {generate.error && <ErrorState message={generate.error} className="mt-4" />}
          <div className="mt-4 flex flex-wrap items-end gap-3">
            <div className="min-w-56 flex-1">
              <label htmlFor="campaign" className="mb-1.5 block text-sm font-medium text-ink-soft">
                {t('nav.campaigns')}
              </label>
              <Select
                id="campaign"
                value={selectedCampaign}
                onChange={(e) => setSelectedCampaign(e.target.value)}
              >
                <option value="">{t('creator.affiliate.choose')}</option>
                {eligible.map((campaign) => (
                  <option key={campaign._id} value={campaign._id}>
                    {campaign.productName} ({campaign.affiliateCommission}%)
                  </option>
                ))}
              </Select>
            </div>
            <Button onClick={onGenerate} disabled={!selectedCampaign} loading={generate.pending}>
              {t('creator.affiliate.generate')}
            </Button>
          </div>
        </Card>
      )}

      {/* -------------------------------- Links --------------------------------- */}
      {data.links.length === 0 ? (
        <EmptyState
          title={t('creator.affiliate.empty.title')}
          description={t('creator.affiliate.empty.body')}
          action={
            <Button asChild>
              <Link href="/creator/opportunities?affiliateAvailable=true">
                {t('creator.affiliate.find')}
              </Link>
            </Button>
          }
        />
      ) : (
        <ul className="space-y-4">
          {data.links.map((link) => {
            const campaign = typeof link.campaignId === 'object' ? (link.campaignId as Campaign) : null;
            const brand =
              campaign && typeof campaign.brandId === 'object'
                ? (campaign.brandId as BrandProfile)
                : null;
            const url = `${API_BASE_URL}/r/${link.uniqueCode}`;
            const rate = link.clicks > 0 ? (link.conversions / link.clicks) * 100 : 0;

            return (
              <li key={link._id}>
                <Card className="p-5">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-sm text-ink-muted">{brand?.companyName ?? 'Brand'}</p>
                      <h2 className="mt-0.5 font-display text-lg font-semibold">{link.productName}</h2>
                    </div>
                    <Badge tone="success">{link.commissionRate}% per sale</Badge>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <code className="min-w-0 flex-1 truncate rounded-lg border border-line bg-cream px-3 py-2.5 text-sm text-ink">
                      {url}
                    </code>
                    <Button variant="secondary" onClick={() => void copyLink(link.uniqueCode)}>
                      {copied === link.uniqueCode ? (
                        <>
                          <Check className="h-4 w-4" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          Copy
                        </>
                      )}
                    </Button>
                  </div>

                  <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-line pt-4 sm:grid-cols-4">
                    {[
                      [t('creator.affiliate.clicks'), compactNumber(link.clicks)],
                      [t('creator.affiliate.sales'), String(link.conversions)],
                      [t('creator.affiliate.salesValue'), inr(link.revenueGenerated)],
                      [t('creator.affiliate.commission'), inr(link.commissionEarned)],
                    ].map(([label, value]) => (
                      <div key={label}>
                        <dt className="text-xs text-ink-muted">{label}</dt>
                        <dd className="mt-0.5 font-display text-lg font-semibold text-ink">{value}</dd>
                      </div>
                    ))}
                  </dl>

                  <p className="mt-4 border-t border-line pt-4 text-sm text-ink-muted">
                    {link.clicks > 0
                      ? `${rate.toFixed(1)}% of people who clicked went on to buy.`
                      : t('creator.affiliate.noTracking')}
                  </p>
                </Card>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
