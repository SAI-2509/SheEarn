'use client';

import Link from 'next/link';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Eye, MousePointerClick, ShoppingBag, IndianRupee, ExternalLink } from 'lucide-react';
import { PageHeader } from '@/components/app-shell';
import { StatCard } from '@/components/stat-card';
import { Badge, Button, Card, DemoNote, EmptyState, ErrorState, Skeleton } from '@/components/ui';
import { useApi } from '@/hooks/useApi';
import { inr, compactNumber, formatDate } from '@/lib/utils';
import type { ContentPerformance } from '@/types';
import { useI18n } from '@/lib/i18n';

interface PerformanceData {
  content: ContentPerformance[];
  totals: { views: number; clicks: number; conversions: number; revenue: number; earnings: number };
  simulated: boolean;
}

/** A plain-language verdict beats a number a creator has to interpret. */
function verdict(item: ContentPerformance): { label: string; tone: 'success' | 'warn' | 'neutral' } {
  const rate = item.clicks > 0 ? item.conversions / item.clicks : 0;
  if (item.conversions >= 20 || rate > 0.08) return { label: 'Excellent', tone: 'success' };
  if (item.conversions >= 5 || rate > 0.03) return { label: 'Doing well', tone: 'warn' };
  return { label: 'Still early', tone: 'neutral' };
}

export default function PerformancePage() {
  const { data, loading, error, reload } = useApi<PerformanceData>('/api/creators/performance');
  const { t } = useI18n();

  if (loading) {
    return (
      <div className="container-page space-y-6 py-8">
        <Skeleton className="h-9 w-64" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
        <Skeleton className="h-64" />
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

  const chartData = [...data.content]
    .sort((a, b) => new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime())
    .map((item) => ({
      name: item.title.length > 18 ? `${item.title.slice(0, 18)}...` : item.title,
      views: item.views,
      conversions: item.conversions,
    }));

  return (
    <div className="container-page space-y-6 py-8">
      <PageHeader
        title={t('creator.performance.title')}
        description={t('creator.performance.subtitle')}
      />

      {data.content.length === 0 ? (
        <EmptyState
          title={t('creator.performance.empty.title')}
          description={t('creator.performance.empty.body')}
          action={
            <Button asChild>
              <Link href="/creator/opportunities">{t('creator.performance.find')}</Link>
            </Button>
          }
        />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard label={t('creator.performance.views')} value={compactNumber(data.totals.views)} icon={Eye} tone="sky" />
            <StatCard
              label={t('creator.performance.clicks')}
              value={compactNumber(data.totals.clicks)}
              icon={MousePointerClick}
              tone="clay"
            />
            <StatCard
              label={t('creator.performance.sales')}
              value={data.totals.conversions}
              hint={inr(data.totals.revenue) + ' in value'}
              icon={ShoppingBag}
              tone="moss"
            />
            <StatCard
              label={t('creator.performance.earned')}
              value={inr(data.totals.earnings)}
              hint="From commission on this content"
              icon={IndianRupee}
              tone="primary"
            />
          </div>

          {data.simulated && (
            <DemoNote>
              View and engagement figures are seeded demo data. In production these sync from the
              platform the content was published on; clicks and sales come from affiliate tracking.
            </DemoNote>
          )}

          {chartData.length > 1 && (
            <Card className="p-5">
              <h2 className="font-display text-lg font-semibold">{t('creator.performance.chart')}</h2>
              <div className="mt-5 h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData} margin={{ top: 4, right: 8, bottom: 0, left: -12 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E9E2D9" vertical={false} />
                    <XAxis dataKey="name" stroke="#7A6F67" fontSize={12} tickLine={false} />
                    <YAxis
                      yAxisId="left"
                      stroke="#7A6F67"
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={(v) => (v >= 1000 ? `${v / 1000}k` : String(v))}
                    />
                    <YAxis
                      yAxisId="right"
                      orientation="right"
                      stroke="#2F7A55"
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        borderRadius: '0.75rem',
                        border: '1px solid #E9E2D9',
                        fontSize: '0.875rem',
                      }}
                    />
                    <Line
                      yAxisId="left"
                      type="monotone"
                      dataKey="views"
                      name={t('creator.performance.views')}
                      stroke="#2C6E9B"
                      strokeWidth={2}
                      dot={{ r: 4 }}
                    />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="conversions"
                      name={t('creator.performance.sales')}
                      stroke="#2F7A55"
                      strokeWidth={2}
                      dot={{ r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <p className="mt-3 text-sm text-ink-muted">
                Views are on the left axis, sales on the right. The gap between them is what tells you
                whether content is entertaining people or actually persuading them.
              </p>
            </Card>
          )}

          <ul className="space-y-4">
            {data.content.map((item) => {
              const result = verdict(item);
              const brand = item.campaignId?.brandId?.companyName;
              return (
                <li key={item._id}>
                  <Card className="p-5">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="min-w-0">
                        {brand && <p className="text-sm text-ink-muted">{brand}</p>}
                        <h2 className="mt-0.5 font-display text-lg font-semibold">{item.title}</h2>
                        <p className="mt-1 text-sm text-ink-muted">
                          {t('creator.performance.published', { date: formatDate(item.publishedAt) })}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge tone={result.tone}>{result.label}</Badge>
                        {item.contentUrl && (
                          <a
                            href={item.contentUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
                          >
                            {t('creator.performance.view')}
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>

                    <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-line pt-4 sm:grid-cols-3 lg:grid-cols-6">
                      {[
                        [t('creator.performance.views'), compactNumber(item.views)],
                        ['Engagement', compactNumber(item.engagement)],
                        [t('creator.performance.clicks'), compactNumber(item.clicks)],
                        [t('creator.performance.sales'), String(item.conversions)],
                        ['Sales value', inr(item.revenue)],
                        ['You earned', inr(item.affiliateEarnings)],
                      ].map(([label, value]) => (
                        <div key={label}>
                          <dt className="text-xs text-ink-muted">{label}</dt>
                          <dd className="mt-0.5 font-display text-lg font-semibold text-ink">{value}</dd>
                        </div>
                      ))}
                    </dl>
                  </Card>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </div>
  );
}
