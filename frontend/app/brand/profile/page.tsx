'use client';

import * as React from 'react';
import { toast } from 'sonner';
import { ShieldCheck } from 'lucide-react';
import { PageHeader } from '@/components/app-shell';
import { ProfilePhotoField } from '@/components/profile-photo';
import { Badge, Button, Card, ErrorState, Field, Input, Skeleton, Textarea, Select } from '@/components/ui';
import { useApi, useAction } from '@/hooks/useApi';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { inr } from '@/lib/utils';
import type { BrandProfile, AuthUser } from '@/types';

const INDUSTRIES = [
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
  'Other',
];

export default function BrandProfilePage() {
  const { data, loading, error, reload } = useApi<{ user: AuthUser; brand: BrandProfile }>(
    '/api/brands/profile'
  );
  const { refresh } = useAuth();
  const [form, setForm] = React.useState<Partial<BrandProfile>>({});
  const [photo, setPhoto] = React.useState('');

  const save = useAction((body: Partial<BrandProfile>) =>
    api<BrandProfile>('/api/brands/profile', { method: 'PUT', body })
  );

  // Name and photo live on the user account, which every role shares.
  const saveAccount = useAction((body: { profileImage?: string }) =>
    api('/api/auth/profile', { method: 'PUT', body })
  );

  React.useEffect(() => {
    if (data?.brand) setForm(data.brand);
    if (data?.user) setPhoto(data.user.profileImage ?? '');
  }, [data]);

  async function onPhotoChange(url: string) {
    setPhoto(url);
    const result = await saveAccount.run({ profileImage: url });
    if (result) {
      await refresh();
      reload();
    }
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const result = await save.run({
      companyName: form.companyName,
      description: form.description,
      website: form.website,
      industry: form.industry,
      location: form.location,
    });
    if (result) {
      toast.success('Profile saved');
      reload();
    }
  }

  if (loading) {
    return (
      <div className="container-page space-y-6 py-8">
        <Skeleton className="h-9 w-48" />
        <Skeleton className="h-80" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="container-page py-8">
        <ErrorState message={error ?? 'We could not load your profile.'} onRetry={reload} />
      </div>
    );
  }

  return (
    <div className="container-page max-w-3xl space-y-6 py-8">
      <PageHeader
        title="Brand profile"
        description="Creators read this before they apply. A clear description gets better applications."
      />

      <Card className="p-5">
        <div className="flex flex-wrap items-center gap-3">
          {data.brand.verified ? (
            <Badge tone="success">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Verified brand
            </Badge>
          ) : (
            <Badge tone="warn">Verification pending</Badge>
          )}
          <span className="text-sm text-ink-muted">
            {data.brand.totalCampaigns} campaigns · {inr(data.brand.totalSpend)} spent
          </span>
        </div>
      </Card>

      <Card className="p-5 sm:p-6">
        <form onSubmit={onSubmit} className="space-y-5" noValidate>
          {(save.error || saveAccount.error) && (
            <ErrorState message={(save.error ?? saveAccount.error)!} />
          )}

          <ProfilePhotoField
            name={data.user?.name ?? form.companyName}
            value={photo}
            onChange={onPhotoChange}
            disabled={saveAccount.pending}
          />

          <Field label="Company name" htmlFor="companyName" required error={save.fieldErrors.companyName}>
            <Input
              id="companyName"
              required
              value={form.companyName ?? ''}
              onChange={(e) => setForm((f) => ({ ...f, companyName: e.target.value }))}
            />
          </Field>

          <Field
            label="About your brand"
            htmlFor="description"
            hint="What you make, who it is for, and what kind of creators you want to work with."
            error={save.fieldErrors.description}
          >
            <Textarea
              id="description"
              rows={5}
              value={form.description ?? ''}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            />
          </Field>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Industry" htmlFor="industry">
              <Select
                id="industry"
                value={form.industry ?? 'Other'}
                onChange={(e) => setForm((f) => ({ ...f, industry: e.target.value }))}
              >
                {INDUSTRIES.map((industry) => (
                  <option key={industry}>{industry}</option>
                ))}
              </Select>
            </Field>

            <Field label="Location" htmlFor="location">
              <Input
                id="location"
                value={form.location ?? ''}
                onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
                placeholder="Mumbai, Maharashtra"
              />
            </Field>
          </div>

          <Field label="Website" htmlFor="website" error={save.fieldErrors.website}>
            <Input
              id="website"
              type="url"
              value={form.website ?? ''}
              onChange={(e) => setForm((f) => ({ ...f, website: e.target.value }))}
              placeholder="https://"
            />
          </Field>

          <Button type="submit" size="lg" loading={save.pending}>
            Save changes
          </Button>
        </form>
      </Card>
    </div>
  );
}
