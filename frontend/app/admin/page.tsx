'use client';

import Link from 'next/link';
import {
  Users,
  UserCircle,
  Building2,
  Megaphone,
  Receipt,
  IndianRupee,
  ShieldAlert,
  BadgeCheck,
  MousePointerClick,
} from 'lucide-react';
import { PageHeader } from '@/components/app-shell';
import { StatCard } from '@/components/stat-card';
import { Card, ErrorState, Skeleton, DemoNote } from '@/components/ui';
import { useApi } from '@/hooks/useApi';
import { inr, compactNumber } from '@/lib/utils';

interface AdminStats {
  totalUsers: number;
  totalCreators: number;
  totalBrands: number;
  activeCampaigns: number;
  totalCampaigns: number;
  totalApplications: number;
  totalTransactions: number;
  platformRevenue: number;
  creatorEarningsPaid: number;
  pendingVerification: number;
  pendingCreatorVerification: number;
  pendingBrandVerification: number;
  flaggedContent: number;
  affiliate: { clicks: number; conversions: number; revenue: number; commission: number };
}

export default function AdminOverviewPage() {
  const { data, loading, error, reload } = useApi<AdminStats>('/api/admin/stats');

  if (loading) {
    return (
      <div className="container-page space-y-6 py-6 sm:py-8">
        <Skeleton className="h-9 w-56" />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="container-page py-8">
        <ErrorState message={error ?? 'We could not load the admin overview.'} onRetry={reload} />
      </div>
    );
  }

  return (
    <div className="container-page space-y-6 py-6 sm:py-8">
      <PageHeader title="Platform overview" description="How SheEarn is doing across creators, brands and money." />

      <section aria-labelledby="people-heading">
        <h2 id="people-heading" className="mb-3 font-display text-lg font-semibold">
          People
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard label="Total users" value={data.totalUsers} icon={Users} tone="neutral" />
          <StatCard label="Creators" value={data.totalCreators} icon={UserCircle} tone="primary" />
          <StatCard label="Brands" value={data.totalBrands} icon={Building2} tone="sky" />
          <StatCard
            label="Pending verification"
            value={data.pendingVerification}
            hint={`${data.pendingCreatorVerification} ${data.pendingCreatorVerification === 1 ? 'creator' : 'creators'}, ${data.pendingBrandVerification} ${data.pendingBrandVerification === 1 ? 'brand' : 'brands'}`}
            icon={BadgeCheck}
            tone="clay"
          />
        </div>
      </section>

      <section aria-labelledby="activity-heading">
        <h2 id="activity-heading" className="mb-3 font-display text-lg font-semibold">
          Activity
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="Active campaigns"
            value={data.activeCampaigns}
            hint={`${data.totalCampaigns} all time`}
            icon={Megaphone}
            tone="primary"
          />
          <StatCard label="Applications" value={data.totalApplications} icon={Receipt} tone="neutral" />
          <StatCard
            label="Affiliate clicks"
            value={compactNumber(data.affiliate.clicks)}
            hint={`${data.affiliate.conversions} sales`}
            icon={MousePointerClick}
            tone="sky"
          />
          <StatCard
            label="Flagged content"
            value={data.flaggedContent}
            hint="Moderation queue"
            icon={ShieldAlert}
            tone="clay"
          />
        </div>
      </section>

      <section aria-labelledby="money-heading">
        <h2 id="money-heading" className="mb-3 font-display text-lg font-semibold">
          Money
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="Platform revenue"
            value={inr(data.platformRevenue)}
            hint="10% campaign commission"
            icon={IndianRupee}
            tone="moss"
          />
          <StatCard
            label="Paid to creators"
            value={inr(data.creatorEarningsPaid)}
            hint="Content payments and commission"
            icon={IndianRupee}
            tone="primary"
          />
          <StatCard
            label="Sales driven for brands"
            value={inr(data.affiliate.revenue)}
            icon={IndianRupee}
            tone="clay"
          />
          <StatCard label="Transactions" value={data.totalTransactions} icon={Receipt} tone="neutral" />
        </div>
      </section>

      <DemoNote>
        All figures come from the seeded demo dataset. Payouts are recorded in MongoDB but simulated -
        no payment provider is connected in this prototype.
      </DemoNote>

      <Card className="p-5">
        <h2 className="font-display text-lg font-semibold">Health check</h2>
        <ul className="mt-3 space-y-2.5 text-sm">
          <li className="flex items-start justify-between gap-4">
            <span className="text-ink-soft">
              Creator earnings versus platform revenue - creators keep{' '}
              {data.creatorEarningsPaid + data.platformRevenue > 0
                ? Math.round(
                    (data.creatorEarningsPaid / (data.creatorEarningsPaid + data.platformRevenue)) * 100
                  )
                : 90}
              % of the money that flows through SheEarn.
            </span>
          </li>
          <li className="flex items-start justify-between gap-4">
            <span className="text-ink-soft">
              {data.totalCampaigns > 0
                ? `${(data.totalApplications / data.totalCampaigns).toFixed(1)} applications per campaign on average.`
                : 'No campaigns yet.'}
            </span>
          </li>
        </ul>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/admin/users" className="text-sm font-medium text-primary hover:underline">
            Verify creators and brands
          </Link>
          <Link href="/admin/transactions" className="text-sm font-medium text-primary hover:underline">
            Review transactions
          </Link>
        </div>
      </Card>
    </div>
  );
}
