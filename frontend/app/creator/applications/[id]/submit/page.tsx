'use client';

import * as React from 'react';
import { use } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { ArrowLeft, Upload, Send, Eye, Check, Share2, IndianRupee, X } from 'lucide-react';
import { PageHeader } from '@/components/app-shell';
import { Button, Card, ErrorState, Field, Input, Skeleton, Textarea, Badge } from '@/components/ui';
import { useApi, useAction } from '@/hooks/useApi';
import { api, API_BASE_URL, getToken, mediaUrl } from '@/lib/api';
import type { Application, Campaign, BrandProfile } from '@/types';
import { useI18n } from '@/lib/i18n';

const FLOW = [
  { icon: Send, label: 'Submit', body: 'You send your content.' },
  { icon: Eye, label: 'Brand review', body: 'They watch and respond.' },
  { icon: Check, label: 'Approved', body: 'They accept the work.' },
  { icon: Share2, label: 'Publish', body: 'It goes live or is delivered.' },
  { icon: IndianRupee, label: 'Earn', body: 'Payment lands in your earnings.' },
];

export default function SubmitContentPage({ params }: { params: Promise<{ id: string }> }) {
    const { t } = useI18n();
  const { id } = use(params);
  const router = useRouter();

  const { data, loading, error, reload } = useApi<Application & { creatorUser?: unknown }>(
    `/api/applications/${id}`
  );

  const [contentUrl, setContentUrl] = React.useState('');
  const [creativeConcept, setCreativeConcept] = React.useState('');
  const [file, setFile] = React.useState<{ url: string; fileType: string; name: string } | null>(null);
  const [uploading, setUploading] = React.useState(false);
  const [uploadError, setUploadError] = React.useState<string | null>(null);

  const submit = useAction((body: Record<string, unknown>) =>
    api<Application>(`/api/applications/${id}/submit`, { method: 'POST', body })
  );

  async function onFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const chosen = event.target.files?.[0];
    if (!chosen) return;

    setUploading(true);
    setUploadError(null);
    const body = new FormData();
    body.append('file', chosen);

    try {
      // Uploads go straight to the API, which stores them and returns a URL.
      const response = await fetch(`${API_BASE_URL}/api/uploads`, {
        method: 'POST',
        headers: getToken() ? { Authorization: `Bearer ${getToken()}` } : {},
        credentials: 'include',
        body,
      });
      const payload = await response.json();
      if (!response.ok || payload.success === false) {
        throw new Error(payload.error?.message ?? 'Upload failed.');
        throw new Error(payload.error?.message ?? t('state.error.generic'));
      }
      setFile({ url: payload.data.url, fileType: payload.data.fileType, name: chosen.name });
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'We could not upload that file.');
      setUploadError(err instanceof Error ? err.message : t('state.error.generic'));
    } finally {
      setUploading(false);
    }
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const result = await submit.run({
      contentUrl: contentUrl || undefined,
      fileUrl: file?.url,
      fileType: file?.fileType,
      creativeConcept: creativeConcept || undefined,
    });
    if (result) {
      toast.success(t('submit.contentSubmitted'), {
        description: t('submit.contentSubmittedBody'),
      });
      router.push('/creator/applications');
    }
  }

  if (loading) {
    return (
      <div className="container-page space-y-4 py-8">
        <Skeleton className="h-9 w-64" />
        <Skeleton className="h-72" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="container-page py-8">
        <ErrorState message={error ?? 'We could not load this application.'} onRetry={reload} />
        <ErrorState message={error ?? t('submit.loadError')} onRetry={reload} />
      </div>
    );
  }

  const campaign = typeof data.campaignId === 'object' ? (data.campaignId as Campaign) : null;
  const brand =
    campaign && typeof campaign.brandId === 'object' ? (campaign.brandId as BrandProfile) : null;
  const alreadySubmitted = data.status === 'SUBMITTED' || data.status === 'CONTENT_APPROVED';
  const canSubmit = (!!contentUrl || !!file) && !uploading;

  return (
    <div className="container-page max-w-3xl space-y-6 py-8">
      <Link
        href="/creator/applications"
        className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        {t('submit.back')}
      </Link>

      <PageHeader
        title={t('submit.title')}
        description={
          campaign
            ? `For "${campaign.title}"${brand ? ` from ${brand.companyName}` : ''}.`
            : undefined
        }
      />

      {campaign?.deliverables?.length ? (
        <Card className="p-5">
          <h2 className="text-sm font-medium text-ink-muted">What they asked for</h2>
                    <h2 className="text-sm font-medium text-ink-muted">{t('submit.requested')}</h2>
          <ul className="mt-2.5 space-y-1.5">
            {campaign.deliverables.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-ink-soft">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-moss" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </Card>
      ) : null}

      {alreadySubmitted ? (
        <Card className="border-moss/30 bg-moss-soft/50 p-5">
          <h2 className="font-display text-lg font-semibold">{t('submit.withBrand')}</h2>
          <p className="mt-1.5 text-ink-soft">
            {data.status === 'CONTENT_APPROVED' ? t('submit.approved') : t('submit.reviewing')}
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Button asChild variant="secondary">
              <Link href="/creator/applications">{t('applications.title')}</Link>
            </Button>
            {data.status === 'CONTENT_APPROVED' && (
              <Button asChild>
                <Link href="/creator/earnings">{t('creator.earnings.title')}</Link>
              </Button>
            )}
          </div>
        </Card>
      ) : (
        <Card className="p-5 sm:p-6">
          <form onSubmit={onSubmit} className="space-y-5" noValidate>
            {submit.error && <ErrorState message={submit.error} />}

            <Field
              label={t('submit.upload')}
              htmlFor="file"
              hint={t('submit.uploadHint')}
              error={uploadError ?? undefined}
            >
              {file ? (
                <div className="flex items-center justify-between gap-3 rounded-lg border border-moss/30 bg-moss-soft/50 px-4 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-ink">{file.name}</p>
                    <a
                      href={mediaUrl(file.url)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-primary hover:underline"
                    >
                      {t('submit.preview')}
                    </a>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => setFile(null)}
                    aria-label={t('submit.remove')}
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              ) : (
                <label
                  htmlFor="file"
                  className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-line bg-cream px-4 py-8 text-center hover:border-primary/50"
                >
                  <Upload className="h-5 w-5 text-ink-muted" aria-hidden="true" />
                  <span className="text-sm font-medium text-ink">
                    {uploading ? t('submit.uploading') : t('submit.choose')}
                  </span>
                  <span className="text-xs text-ink-muted">{t('submit.orLink')}</span>
                  <input
                    id="file"
                    type="file"
                    accept="image/*,video/*"
                    className="sr-only"
                    onChange={onFileChange}
                    disabled={uploading}
                  />
                </label>
              )}
            </Field>

            <Field
              label={t('submit.link')}
              htmlFor="contentUrl"
              hint={t('submit.linkHint')}
              error={submit.fieldErrors.contentUrl}
            >
              <Input
                id="contentUrl"
                type="url"
                inputMode="url"
                value={contentUrl}
                onChange={(e) => setContentUrl(e.target.value)}
                placeholder="https://"
              />
            </Field>

            <Field
              label={t('submit.idea')}
              htmlFor="creativeConcept"
              hint={t('submit.ideaHint')}
              error={submit.fieldErrors.creativeConcept}
            >
              <Textarea
                id="creativeConcept"
                rows={5}
                value={creativeConcept}
                onChange={(e) => setCreativeConcept(e.target.value)}
                placeholder="I opened on the product close-up with the sound up, then..."
              />
            </Field>

            <Button type="submit" size="lg" loading={submit.pending} disabled={!canSubmit}>
              {t('submit.submit')}
            </Button>
            {!canSubmit && !uploading && (
              <p className="text-sm text-ink-muted">{t('submit.needFile')}</p>
            )}
          </form>
        </Card>
      )}

      <Card className="p-5">
        <h2 className="text-sm font-medium text-ink-muted">{t('submit.next')}</h2>
        <ol className="mt-4 grid gap-4 sm:grid-cols-5">
          {FLOW.map((step, index) => (
            <li key={step.label} className="flex gap-3 sm:block">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-cream text-ink-soft">
                <step.icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="sm:mt-2 sm:block">
                <span className="block text-sm font-medium text-ink">
                  {index + 1}. {step.label}
                </span>
                <span className="block text-xs text-ink-muted">{step.body}</span>
              </span>
            </li>
          ))}
        </ol>
        {campaign && campaign.affiliateCommission > 0 && (
          <Badge tone="success" className="mt-4">
            This campaign also pays {campaign.affiliateCommission}% on every sale
          </Badge>
        )}
      </Card>
    </div>
  );
}
