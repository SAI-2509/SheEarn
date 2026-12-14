'use client';

import { PageHeader } from '@/components/app-shell';
import { Badge, Card, DemoNote, EmptyState, ErrorState, Input, Select, Skeleton } from '@/components/ui';
import * as React from 'react';
import { useApi } from '@/hooks/useApi';
import { inr, formatDate, LABELS } from '@/lib/utils';
import type { Transaction } from '@/types';
import { useI18n } from '@/lib/i18n';

export default function AdminTransactionsPage() {
  const { t } = useI18n();
  const [q, setQ] = React.useState('');
  const [type, setType] = React.useState('');
  const path = `/api/admin/transactions${q || type ? `?${new URLSearchParams({ ...(q ? { q } : {}), ...(type ? { type } : {}) }).toString()}` : ''}`;
  const { data, loading, error, reload } = useApi<Transaction[]>(path, [q, type]);

  return (
    <div className="container-page space-y-6 py-8">
      <PageHeader
        title={t('admin.transactions.title')}
        description={t('admin.transactions.subtitle')}
      />

      <div className="flex flex-wrap gap-3">
        <Input value={q} onChange={(event) => setQ(event.target.value)} placeholder={t('admin.transactions.search')} className="max-w-sm" />
        <Select value={type} onChange={(event) => setType(event.target.value)} className="max-w-xs">
          <option value="">{t('admin.transactions.allTypes')}</option>
          {Object.entries(LABELS.transactionType).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </Select>
      </div>

      <DemoNote>
        Every row is a real MongoDB record written by the application, but settlement is simulated. No
        payment provider is connected in this prototype.
      </DemoNote>

      {loading ? (
        <div className="space-y-3">
          {[0, 1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-16" />
          ))}
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={reload} />
      ) : !data?.length ? (
        <EmptyState title={t('admin.transactions.empty')} description={t('creator.earnings.empty.body')} />
      ) : (
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[40rem] text-left text-sm">
              <thead className="border-b border-line bg-cream text-xs uppercase tracking-wide text-ink-muted">
                <tr>
                  <th scope="col" className="px-5 py-3 font-medium">{t('admin.table.description')}</th>
                  <th scope="col" className="px-5 py-3 font-medium">{t('admin.table.parties')}</th>
                  <th scope="col" className="px-5 py-3 font-medium">Type</th>
                  <th scope="col" className="px-5 py-3 font-medium">Date</th>
                  <th scope="col" className="px-5 py-3 text-right font-medium">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {data.map((transaction) => (
                  <tr key={transaction._id}>
                    <td className="px-5 py-3.5 text-ink">{transaction.description}</td>
                    <td className="px-5 py-3.5 text-ink-soft">
                      <div>{typeof transaction.brandId === 'object' ? `From: ${transaction.brandId.companyName}` : 'From: -'}</div>
                      <div>{typeof transaction.creatorId === 'object' && typeof transaction.creatorId.userId === 'object' ? `To: ${transaction.creatorId.userId.name}` : 'To: -'}</div>
                      {typeof transaction.campaignId === 'object' && <div className="text-xs text-ink-muted">{transaction.campaignId.title}</div>}
                    </td>
                    <td className="px-5 py-3.5">
                      <Badge
                        tone={
                          transaction.type === 'PLATFORM_FEE'
                            ? 'info'
                            : transaction.type === 'AFFILIATE_COMMISSION'
                              ? 'success'
                              : 'neutral'
                        }
                      >
                        {LABELS.transactionType[transaction.type]}
                      </Badge>
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-ink-muted">
                      {formatDate(transaction.createdAt)}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-right tabular-nums text-ink">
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
