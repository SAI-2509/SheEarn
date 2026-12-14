'use client';

import * as React from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import { ShieldCheck, ExternalLink } from 'lucide-react';
import { PageHeader } from '@/components/app-shell';
import { Avatar, Badge, Button, Card, EmptyState, ErrorState, Select, Skeleton } from '@/components/ui';
import { useApi, useAction } from '@/hooks/useApi';
import { api } from '@/lib/api';
import { formatDate, inr } from '@/lib/utils';
import type { AuthUser, CreatorProfile, BrandProfile } from '@/types';
import { useI18n } from '@/lib/i18n';

type Row = AuthUser & {
  _id: string;
  createdAt: string;
  creatorProfile: CreatorProfile | null;
  brand: BrandProfile | null;
};

export default function AdminUsersPage() {
  const { t } = useI18n();
  const [role, setRole] = React.useState('');
  const path = role ? `/api/admin/users?role=${role}` : '/api/admin/users';
  const { data, loading, error, reload } = useApi<Row[]>(path);

  const verify = useAction((input: { id: string; kind: 'creator' | 'brand'; verified: boolean }) =>
    api(`/api/admin/verify/${input.id}`, {
      method: 'PATCH',
      body: { kind: input.kind, verified: input.verified },
    })
  );

  async function toggle(id: string, kind: 'creator' | 'brand', verified: boolean) {
    const result = await verify.run({ id, kind, verified });
    if (result) {
      toast.success(verified ? t('common.verified') : t('common.verificationRemoved'));
      reload();
    }
  }

  return (
    <div className="container-page space-y-6 py-8">
      <PageHeader
        title={t('admin.users.title')}
        description={t('admin.users.subtitle')}
        action={
          <div className="w-48">
            <label htmlFor="role" className="sr-only">
              {t('admin.users.allRoles')}
            </label>
            <Select id="role" value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="">{t('admin.users.allRoles')}</option>
              <option value="CREATOR">{t('admin.users.creators')}</option>
              <option value="BRAND">{t('admin.users.brands')}</option>
              <option value="ADMIN">Admins</option>
            </Select>
          </div>
        }
      />

      {verify.error && <ErrorState message={verify.error} />}

      {loading ? (
        <div className="space-y-3">
          {[0, 1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-20" />
          ))}
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={reload} />
      ) : !data?.length ? (
        <EmptyState title={t('state.empty.generic')} description={t('opportunities.clear')} />
      ) : (
        <ul className="space-y-3">
          {data.map((row) => {
            const kind = row.creatorProfile ? 'creator' : row.brand ? 'brand' : null;
            const verified = row.creatorProfile?.verified ?? row.brand?.verified ?? false;
            const profileId = row.creatorProfile?._id ?? row.brand?._id;

            return (
              <li key={row._id}>
                <Card className="flex flex-wrap items-center justify-between gap-4 p-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <Avatar name={row.name} src={row.profileImage} size="md" />
                    <div className="min-w-0">
                      <p className="flex items-center gap-1.5 truncate font-medium text-ink">
                        {row.brand?.companyName ?? row.name}
                        {verified && (
                          <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-moss" aria-label="Verified" />
                        )}
                      </p>
                      <p className="truncate text-sm text-ink-muted">
                        {row.email} · joined {formatDate(row.createdAt)}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <Badge
                      tone={row.role === 'CREATOR' ? 'primary' : row.role === 'BRAND' ? 'info' : 'neutral'}
                    >
                      {row.role.toLowerCase()}
                    </Badge>

                    {row.creatorProfile && (
                      <span className="text-sm text-ink-muted">
                        Score {row.creatorProfile.creatorScore} ·{' '}
                        {inr(row.creatorProfile.totalEarnings)} earned
                      </span>
                    )}
                    {row.brand && (
                      <span className="text-sm text-ink-muted">
                        {row.brand.totalCampaigns} campaigns
                      </span>
                    )}

                    {row.creatorProfile && (
                      <Link
                        href={`/creators/${row.creatorProfile._id}`}
                        target="_blank"
                        className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
                      >
                        Portfolio
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    )}

                    {kind && profileId && (
                      <Button
                        variant={verified ? 'ghost' : 'secondary'}
                        size="sm"
                        onClick={() => toggle(profileId, kind, !verified)}
                      >
                        {verified ? t('common.removeVerification') : t('common.verify')}
                      </Button>
                    )}
                  </div>
                </Card>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
