'use client';

import * as React from 'react';
import { toast } from 'sonner';
import { PageHeader } from '@/components/app-shell';
import { ProfilePhotoField } from '@/components/profile-photo';
import { Button, Card, ErrorState, Field, Input, Skeleton } from '@/components/ui';
import { useApi, useAction } from '@/hooks/useApi';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { useI18n } from '@/lib/i18n';
import type { AuthUser } from '@/types';

/**
 * Admin account settings.
 *
 * Uses the same shared PUT /api/auth/profile endpoint as the creator and brand
 * profile screens, so the photo feature behaves identically for every role.
 */
export default function AdminProfilePage() {
  const { data, loading, error, reload } = useApi<{ user: AuthUser }>('/api/auth/me');
  const { refresh } = useAuth();
  const { t } = useI18n();

  const [name, setName] = React.useState('');
  const [location, setLocation] = React.useState('');
  const [photo, setPhoto] = React.useState('');

  const save = useAction((body: Record<string, unknown>) =>
    api('/api/auth/profile', { method: 'PUT', body })
  );

  React.useEffect(() => {
    if (!data?.user) return;
    setName(data.user.name ?? '');
    setLocation(data.user.location ?? '');
    setPhoto(data.user.profileImage ?? '');
  }, [data]);

  async function onPhotoChange(url: string) {
    setPhoto(url);
    const result = await save.run({ profileImage: url });
    if (result) {
      await refresh();
      reload();
    }
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const result = await save.run({ name, location, profileImage: photo });
    if (result) {
      toast.success(t('profile.saved'));
      await refresh();
      reload();
    }
  }

  if (loading) {
    return (
      <div className="container-page max-w-2xl space-y-6 py-6 sm:py-8">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-80" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="container-page py-6 sm:py-8">
        <ErrorState message={error ?? t('state.error.generic')} onRetry={reload} />
      </div>
    );
  }

  return (
    <div className="container-page max-w-2xl space-y-6 py-6 sm:py-8">
      <PageHeader title={t('profile.title')} description={t('profile.subtitle')} />

      <Card className="p-5 sm:p-6">
        <form onSubmit={onSubmit} className="space-y-6" noValidate>
          {save.error && <ErrorState message={save.error} />}

          <ProfilePhotoField
            name={name}
            value={photo}
            onChange={onPhotoChange}
            disabled={save.pending}
          />

          <Field label={t('profile.name')} htmlFor="name" required error={save.fieldErrors.name}>
            <Input id="name" required value={name} onChange={(e) => setName(e.target.value)} />
          </Field>

          <Field label={t('profile.location')} htmlFor="location">
            <Input id="location" value={location} onChange={(e) => setLocation(e.target.value)} />
          </Field>

          <Button type="submit" size="lg" loading={save.pending}>
            {t('common.saveChanges')}
          </Button>
        </form>
      </Card>
    </div>
  );
}
