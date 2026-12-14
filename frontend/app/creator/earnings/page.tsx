'use client';

import Link from 'next/link';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { IndianRupee, Link2, TrendingUp, Clock } from 'lucide-react';
import { PageHeader } from '@/components/app-shell';
import { StatCard } from '@/components/stat-card';
import { Badge, Button, Card, EmptyState, ErrorState, Skeleton, DemoNote } from '@/components/ui';
import { useApi } from '@/hooks/useApi';
import { inr, formatDate, LABELS } from '@/lib/utils';
import type { Transaction } from '@/types';
import { useI18n } from '@/lib/i18n';

interface EarningsData {
  totalEarnings: number;
  pending: number;
  salesGenerated: number;
  affiliateEarnings: number;
  byType: { _id: string; total: number; count: number }[];
  series: { month: string; amount: number }[];
  transactions: Transaction[];
  simulatedPayouts: boolean;
}

const monthLabel = (key: string) =>
  new Date(`${key}-01`).toLocaleDateString('en-IN', { month: 'short', year: '2-digit' });

export default function EarningsPage() {
  const { data, loading, error, reload } = useApi<EarningsData>('/api/creators/earnings');
  const { t } = useI18n();

  if (loading) {
    return (
      <div className="container-page space-y-6 py-8">
        <Skeleton className="h-9 w-48" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
        <Skeleton className="h-72" />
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

  const hasEarnings = data.transactions.length > 0;
  const chartData = data.series.map((point) => ({
    month: monthLabel(point.month),
    amount: point.amount,
  }));

  return (
    <div className="container-page space-y-6 py-8">
      <PageHeader
        title={t('creator.earnings.title')}
        description={t('creator.earnings.subtitle')}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label={t('creator.earnings.total')}
          value={inr(data.totalEarnings)}
          icon={IndianRupee}
          tone="primary"
        />
        <StatCard
          label={t('creator.earnings.affiliate')}
          value={inr(data.affiliateEarnings)}
          hint={t('creator.earnings.affiliateHint')}
          icon={Link2}
          tone="moss"
        />
        <StatCard
          label={t('creator.earnings.sales')}
          value={inr(data.salesGenerated)}
          hint={t('creator.earnings.salesHint')}
          icon={TrendingUp}
          tone="clay"
        />
        <StatCard
          label={t('creator.earnings.pending')}
          value={inr(data.pending)}
          hint={t('creator.earnings.pendingHint')}
          icon={Clock}
          tone="sky"
        />
      </div>

      {data.simulatedPayouts && (
        <DemoNote>
          {t('creator.earnings.simulated')}
        </DemoNote>
      )}

      {!hasEarnings ? (
        <EmptyState
          title={t('creator.earnings.empty.title')}
          description={t('creator.earnings.empty.body')}
          action={
            <Button asChild>
              <Link href="/creator/opportunities">{t('creator.earnings.find')}</Link>
            </Button>
          }
        />
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <Card className="p-5">
            <h2 className="font-display text-lg font-semibold">{t('creator.earnings.overTime')}</h2>
            <div className="mt-5 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 4, right: 4, bottom: 0, left: -12 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E9E2D9" vertical={false} />
                  <XAxis
                    dataKey="month"
                    stroke="#7A6F67"
                    fontSize={12}
                    tickLine={false}
                    axisLine={{ stroke: '#E9E2D9' }}
                  />
                  <YAxis
                    stroke="#7A6F67"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => `₹${value >= 1000 ? `${value / 1000}k` : value}`}
                  />
                  <Tooltip
                    cursor={{ fill: '#FBEDF2' }}
                    formatter={(value: number) => [inr(value), 'Earned']}
                    contentStyle={{
                      borderRadius: '0.75rem',
                      border: '1px solid #E9E2D9',
                      fontSize: '0.875rem',
                    }}
                  />
                  <Bar dataKey="amount" fill="#A8325A" radius={[6, 6, 0, 0]} maxBarSize={48} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card className="p-5">
            <h2 className="font-display text-lg font-semibold">{t('creator.earnings.source')}</h2>
            <dl className="mt-4 space-y-3">
              {data.byType.map((entry) => (
                <div key={entry._id} className="flex items-center justify-between gap-3">
                  <dt className="text-sm text-ink-soft">
                    {LABELS.transactionType[entry._id] ?? entry._id}
                    <span className="ml-1.5 text-xs text-ink-muted">
                      ({entry.count} {entry.count === 1 ? t('creator.earnings.payment') : t('creator.earnings.payments')})
                    </span>
                  </dt>
                  <dd className="font-medium tabular-nums text-ink">{inr(entry.total)}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-5 rounded-lg bg-cream p-4">
              <p className="text-sm text-ink-soft">
                {t('creator.earnings.sourceBody')}
              </p>
              <Button asChild variant="secondary" size="sm" className="mt-3">
                <Link href="/creator/affiliate">{t('creator.earnings.links')}</Link>
              </Button>
            </div>
          </Card>
        </div>
      )}

      {hasEarnings && (
        <Card>
          <div className="px-5 pt-5">
            <h2 className="font-display text-lg font-semibold">{t('creator.earnings.all')}</h2>
          </div>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[36rem] text-left text-sm">
              <thead className="border-y border-line bg-cream text-xs uppercase tracking-wide text-ink-muted">
                <tr>
                  <th scope="col" className="px-5 py-3 font-medium">
                    {t('creator.earnings.whatFor')}
                  </th>
                  <th scope="col" className="px-5 py-3 font-medium">
                    {t('creator.earnings.type')}
                  </th>
                  <th scope="col" className="px-5 py-3 font-medium">
                    {t('creator.earnings.date')}
                  </th>
                  <th scope="col" className="px-5 py-3 text-right font-medium">
                    {t('creator.earnings.amount')}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {data.transactions
                  .filter((t) => t.type !== 'PLATFORM_FEE')
                  .map((transaction) => (
                    <tr key={transaction._id}>
                      <td className="px-5 py-3.5">
                        <p className="font-medium text-ink">{transaction.description}</p>
                        {typeof transaction.brandId === 'object' && transaction.brandId && (
                          <p className="text-xs text-ink-muted">{transaction.brandId.companyName}</p>
                        )}
                      </td>
                      <td className="px-5 py-3.5">
                        <Badge
                          tone={transaction.type === 'AFFILIATE_COMMISSION' ? 'success' : 'neutral'}
                        >
                          {LABELS.transactionType[transaction.type]}
                        </Badge>
                      </td>
                      <td className="whitespace-nowrap px-5 py-3.5 text-ink-muted">
                        {formatDate(transaction.createdAt)}
                      </td>
                      <td className="whitespace-nowrap px-5 py-3.5 text-right font-medium tabular-nums text-ink">
                        {inr(transaction.amount)}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}
