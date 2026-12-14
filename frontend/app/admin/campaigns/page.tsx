'use client';

import * as React from 'react';
import { PageHeader } from '@/components/app-shell';
import { Badge, Card, EmptyState, ErrorState, Input, Select, Skeleton } from '@/components/ui';
import { useApi } from '@/hooks/useApi';
import { inr, formatDate, LABELS } from '@/lib/utils';
import type { Campaign, BrandProfile } from '@/types';
import { useI18n } from '@/lib/i18n';

export default function AdminCampaignsPage() {
  const { t } = useI18n();
  const [brandId, setBrandId] = React.useState('');
  const [q, setQ] = React.useState('');
  const path = `/api/admin/campaigns${brandId || q ? `?${new URLSearchParams({ ...(brandId ? { brandId } : {}), ...(q ? { q } : {}) }).toString()}` : ''}`;
  const { data, loading, error, reload } = useApi<Campaign[]>(path, [brandId, q]);
  const { data: allCampaigns } = useApi<Campaign[]>('/api/admin/campaigns');
  const brands = React.useMemo(() => {
    const values = (allCampaigns ?? [])
      .map((campaign) => (typeof campaign.brandId === 'object' ? campaign.brandId : null))
      .filter((brand): brand is BrandProfile => !!brand);
    return [...new Map(values.map((brand) => [brand._id, brand])).values()].sort((a, b) =>
      a.companyName.localeCompare(b.companyName)
    );
  }, [allCampaigns]);

  return (
    <div className="container-page space-y-6 py-8">
      <PageHeader title={t('admin.campaigns.title')} description={t('admin.campaigns.subtitle')} />

      <div className="flex flex-wrap gap-3">
        <Input value={q} onChange={(event) => setQ(event.target.value)} placeholder={t('admin.campaigns.search')} className="max-w-sm" />
        <Select value={brandId} onChange={(event) => setBrandId(event.target.value)} className="max-w-xs">
          <option value="">{t('admin.campaigns.allBrands')}</option>
          {brands.map((brand) => <option key={brand._id} value={brand._id}>{brand.companyName}</option>)}
        </Select>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[0, 1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-20" />
          ))}
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={reload} />
      ) : !data?.length ? (
        <EmptyState title={t('admin.campaigns.empty')} description={t('brand.campaigns.empty.body')} />
      ) : (
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[44rem] text-left text-sm">
              <thead className="border-b border-line bg-cream text-xs uppercase tracking-wide text-ink-muted">
                <tr>
                  <th scope="col" className="px-5 py-3 font-medium">{t('admin.table.campaign')}</th>
                  <th scope="col" className="px-5 py-3 font-medium">{t('admin.table.brand')}</th>
                  <th scope="col" className="px-5 py-3 font-medium">{t('admin.table.pays')}</th>
                  <th scope="col" className="px-5 py-3 font-medium">{t('admin.table.status')}</th>
                  <th scope="col" className="px-5 py-3 text-right font-medium">{t('admin.table.budget')}</th>
                  <th scope="col" className="px-5 py-3 text-right font-medium">{t('admin.table.applications')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {data.map((campaign) => {
                  const brand =
                    typeof campaign.brandId === 'object' ? (campaign.brandId as BrandProfile) : null;
                  return (
                    <tr key={campaign._id}>
                      <td className="px-5 py-3.5">
                        <p className="font-medium text-ink">{campaign.title}</p>
                        <p className="text-xs text-ink-muted">
                          Posted {formatDate(campaign.createdAt)}
                        </p>
                      </td>
                      <td className="px-5 py-3.5 text-ink-soft">{brand?.companyName ?? '-'}</td>
                      <td className="px-5 py-3.5 text-ink-soft">
                        {LABELS.paymentType[campaign.paymentType]}
                      </td>
                      <td className="px-5 py-3.5">
                        <Badge
                          tone={
                            campaign.status === 'OPEN'
                              ? 'success'
                              : campaign.status === 'IN_PROGRESS'
                                ? 'warn'
                                : 'neutral'
                          }
                        >
                          {campaign.status.toLowerCase()}
                        </Badge>
                      </td>
                      <td className="px-5 py-3.5 text-right tabular-nums text-ink">
                        {inr(campaign.budget)}
                      </td>
                      <td className="px-5 py-3.5 text-right tabular-nums text-ink">
                        {campaign.applicationCount}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}
