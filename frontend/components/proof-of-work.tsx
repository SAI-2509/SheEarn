'use client';

import * as React from 'react';
import { toast } from 'sonner';
import {
  Plus,
  ExternalLink,
  Github,
  Pencil,
  Trash2,
  X,
  ImagePlus,
  Target,
  Calendar,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  ErrorState,
  Field,
  Input,
  Select,
  Textarea,
} from './ui';
import { useAction } from '@/hooks/useApi';
import { api, mediaUrl, ApiError } from '@/lib/api';
import { uploadFile } from '@/lib/upload';
import { useI18n } from '@/lib/i18n';
import { formatDate, cn } from '@/lib/utils';
import type { PortfolioItem } from '@/types';

const SKILLS = [
  'Video Editing',
  'Graphic Design',
  'Photography',
  'Writing',
  'Social Media',
  'Marketing',
  'Illustration',
  'Animation',
  'Voiceover',
  'Content Creation',
];

const CATEGORIES = [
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
];

interface FormState {
  title: string;
  description: string;
  skills: string[];
  projectUrl: string;
  repoUrl: string;
  outcome: string;
  category: string;
  brandName: string;
  completedAt: string;
  images: string[];
}

const EMPTY: FormState = {
  title: '',
  description: '',
  skills: [],
  projectUrl: '',
  repoUrl: '',
  outcome: '',
  category: '',
  brandName: '',
  completedAt: '',
  images: [],
};

/**
 * Proof of Work: work a creator did anywhere, shown alongside the campaign work
 * the platform records automatically.
 *
 * Reads and writes through the existing creator portfolio endpoints
 * (POST/PUT/DELETE /api/creators/portfolio), so there is one portfolio, not two.
 */
export function ProofOfWork({
  items,
  isOwner,
  onChanged,
}: {
  items: PortfolioItem[];
  isOwner?: boolean;
  onChanged?: () => void;
}) {
  const { t } = useI18n();
  const [editing, setEditing] = React.useState<string | null>(null);
  const [showForm, setShowForm] = React.useState(false);

  return (
    <section aria-labelledby="pow-heading" className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
        <div>
          <h2 id="pow-heading" className="font-display text-xl font-semibold">
            {t('pow.title')}
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-ink-muted">{t('pow.subtitle')}</p>
        </div>
        {isOwner && !showForm && !editing && (
          <Button
            size="sm"
            className="shrink-0"
            onClick={() => {
              setShowForm(true);
              setEditing(null);
            }}
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            {t('pow.add')}
          </Button>
        )}
      </div>

      {showForm && isOwner && (
        <ProofOfWorkForm
          onDone={() => {
            setShowForm(false);
            onChanged?.();
          }}
          onCancel={() => setShowForm(false)}
        />
      )}

      {items.length === 0 && !showForm ? (
        <EmptyState
          title={isOwner ? t('pow.empty.owner.title') : t('pow.empty.public')}
          description={isOwner ? t('pow.empty.owner.body') : undefined}
          action={
            isOwner ? (
              <Button onClick={() => setShowForm(true)}>
                <Plus className="h-4 w-4" aria-hidden="true" />
                {t('pow.add')}
              </Button>
            ) : undefined
          }
        />
      ) : (
        <ul className="grid items-stretch gap-4 md:grid-cols-2">
          {items.map((item) => (
            <li key={item._id}>
              {editing === item._id && isOwner ? (
                <ProofOfWorkForm
                  item={item}
                  onDone={() => {
                    setEditing(null);
                    onChanged?.();
                  }}
                  onCancel={() => setEditing(null)}
                />
              ) : (
                <ProofOfWorkCard
                  item={item}
                  isOwner={isOwner}
                  onEdit={() => setEditing(item._id ?? null)}
                  onChanged={onChanged}
                />
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

/* ------------------------------- One entry ------------------------------- */

function ProofOfWorkCard({
  item,
  isOwner,
  onEdit,
  onChanged,
}: {
  item: PortfolioItem;
  isOwner?: boolean;
  onEdit: () => void;
  onChanged?: () => void;
}) {
  const { t } = useI18n();
  const remove = useAction((id: string) =>
    api(`/api/creators/portfolio/${id}`, { method: 'DELETE' })
  );

  async function onDelete() {
    if (!item._id) return;
    if (!window.confirm(t('pow.delete.confirm'))) return;
    const result = await remove.run(item._id);
    if (result) {
      toast.success(t('pow.deleted'));
      onChanged?.();
    }
  }

  return (
    <Card className="flex h-full flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          {item.brandName && <p className="truncate text-sm text-ink-muted">{item.brandName}</p>}
          <h3 className="mt-0.5 font-display text-lg font-semibold leading-snug">{item.title}</h3>
        </div>
        {item.category && (
          <Badge tone="outline" className="shrink-0">
            {item.category}
          </Badge>
        )}
      </div>

      {item.description && (
        <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">{item.description}</p>
      )}

      {item.images?.length > 0 && (
        <ul className="mt-3.5 flex flex-wrap gap-2">
          {item.images.map((image) => (
            <li key={image}>
              <a href={mediaUrl(image)} target="_blank" rel="noopener noreferrer">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={mediaUrl(image)}
                  alt=""
                  className="h-16 w-16 rounded-lg border border-line object-cover"
                />
              </a>
            </li>
          ))}
        </ul>
      )}

      {item.outcome && (
        <div className="mt-3.5 rounded-lg bg-moss-soft/50 p-3.5">
          <p className="flex items-center gap-1.5 text-xs font-medium text-moss">
            <Target className="h-3.5 w-3.5" aria-hidden="true" />
            {t('pow.result')}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-ink-soft">{item.outcome}</p>
        </div>
      )}

      {item.skills?.length > 0 && (
        <div className="mt-3.5">
          <p className="text-xs text-ink-muted">{t('pow.skillsUsed')}</p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {item.skills.map((skill) => (
              <Badge key={skill} tone="neutral">
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      )}

      {remove.error && <ErrorState message={remove.error} className="mt-3" />}

      <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-3.5 text-sm">
        {item.projectUrl && (
          <a
            href={item.projectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
          >
            {t('pow.viewProject')}
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )}
        {item.repoUrl && (
          <a
            href={item.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            {t('pow.viewSource')}
          </a>
        )}
        {item.completedAt && (
          <span className="inline-flex items-center gap-1 text-ink-muted">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            {formatDate(item.completedAt)}
          </span>
        )}

        {isOwner && (
          <span className="ml-auto flex items-center gap-1">
            <Button variant="ghost" size="sm" onClick={onEdit} aria-label={t('pow.edit')}>
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              {t('common.edit')}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={onDelete}
              loading={remove.pending}
              aria-label={t('common.remove')}
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          </span>
        )}
      </div>
    </Card>
  );
}

/* --------------------------------- Form ---------------------------------- */

function ProofOfWorkForm({
  item,
  onDone,
  onCancel,
}: {
  item?: PortfolioItem;
  onDone: () => void;
  onCancel: () => void;
}) {
  const { t } = useI18n();
  const [form, setForm] = React.useState<FormState>(
    item
      ? {
          title: item.title ?? '',
          description: item.description ?? '',
          skills: item.skills ?? [],
          projectUrl: item.projectUrl ?? '',
          repoUrl: item.repoUrl ?? '',
          outcome: item.outcome ?? '',
          category: item.category ?? '',
          brandName: item.brandName ?? '',
          completedAt: item.completedAt ? item.completedAt.slice(0, 10) : '',
          images: item.images ?? [],
        }
      : EMPTY
  );
  const [uploading, setUploading] = React.useState(false);
  const [uploadError, setUploadError] = React.useState<string | null>(null);
  const fileRef = React.useRef<HTMLInputElement>(null);

  const save = useAction((body: Record<string, unknown>) =>
    item?._id
      ? api(`/api/creators/portfolio/${item._id}`, { method: 'PUT', body })
      : api('/api/creators/portfolio', { method: 'POST', body })
  );

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function onFiles(event: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []).slice(0, 6 - form.images.length);
    if (!files.length) return;

    setUploading(true);
    setUploadError(null);
    try {
      const uploaded = await Promise.all(files.map(uploadFile));
      set('images', [...form.images, ...uploaded.map((u) => u.url)]);
    } catch (err) {
      setUploadError(err instanceof ApiError ? err.message : t('state.error.generic'));
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const result = await save.run({
      title: form.title,
      description: form.description || undefined,
      skills: form.skills,
      projectUrl: form.projectUrl,
      repoUrl: form.repoUrl,
      outcome: form.outcome || undefined,
      category: form.category || undefined,
      brandName: form.brandName || undefined,
      completedAt: form.completedAt || undefined,
      images: form.images,
      mediaUrl: form.projectUrl || form.images[0] || '',
      mediaType: form.images.length ? 'image' : 'link',
    });
    if (result) {
      toast.success(item ? t('pow.updated') : t('pow.added'));
      onDone();
    }
  }

  return (
    <Card className="p-5">
      <form onSubmit={onSubmit} className="space-y-4" noValidate>
        {save.error && <ErrorState message={save.error} />}

        <Field
          label={t('pow.field.title')}
          htmlFor="pow-title"
          required
          error={save.fieldErrors.title}
        >
          <Input
            id="pow-title"
            required
            value={form.title}
            onChange={(e) => set('title', e.target.value)}
            placeholder={t('pow.field.title.placeholder')}
          />
        </Field>

        <Field label={t('pow.field.description')} htmlFor="pow-description">
          <Textarea
            id="pow-description"
            rows={3}
            value={form.description}
            onChange={(e) => set('description', e.target.value)}
            placeholder={t('pow.field.description.placeholder')}
          />
        </Field>

        <fieldset>
          <legend className="mb-2 text-sm font-medium text-ink-soft">{t('pow.field.skills')}</legend>
          <div className="flex flex-wrap gap-2">
            {SKILLS.map((skill) => {
              const selected = form.skills.includes(skill);
              return (
                <button
                  key={skill}
                  type="button"
                  aria-pressed={selected}
                  onClick={() =>
                    set(
                      'skills',
                      selected ? form.skills.filter((s) => s !== skill) : [...form.skills, skill]
                    )
                  }
                  className={cn(
                    'rounded-full border px-3 py-1.5 text-sm transition-colors',
                    selected
                      ? 'border-primary bg-primary text-white'
                      : 'border-line bg-white text-ink-soft hover:border-ink-muted/50'
                  )}
                >
                  {skill}
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label={t('pow.field.projectUrl')} htmlFor="pow-projectUrl">
            <Input
              id="pow-projectUrl"
              type="url"
              inputMode="url"
              value={form.projectUrl}
              onChange={(e) => set('projectUrl', e.target.value)}
              placeholder="https://"
            />
          </Field>

          <Field
            label={t('pow.field.repoUrl')}
            htmlFor="pow-repoUrl"
            hint={t('pow.field.repoUrl.hint')}
          >
            <Input
              id="pow-repoUrl"
              type="url"
              inputMode="url"
              value={form.repoUrl}
              onChange={(e) => set('repoUrl', e.target.value)}
              placeholder="https://github.com/"
            />
          </Field>
        </div>

        <Field
          label={t('pow.field.outcome')}
          htmlFor="pow-outcome"
          hint={t('pow.field.outcome.hint')}
        >
          <Textarea
            id="pow-outcome"
            rows={3}
            value={form.outcome}
            onChange={(e) => set('outcome', e.target.value)}
            placeholder={t('pow.field.outcome.placeholder')}
          />
        </Field>

        <div className="grid gap-4 sm:grid-cols-3">
          <Field label={t('pow.field.category')} htmlFor="pow-category">
            <Select
              id="pow-category"
              value={form.category}
              onChange={(e) => set('category', e.target.value)}
            >
              <option value="">—</option>
              {CATEGORIES.map((category) => (
                <option key={category}>{category}</option>
              ))}
            </Select>
          </Field>

          <Field label={t('pow.field.brandName')} htmlFor="pow-brandName">
            <Input
              id="pow-brandName"
              value={form.brandName}
              onChange={(e) => set('brandName', e.target.value)}
            />
          </Field>

          <Field label={t('pow.field.completedAt')} htmlFor="pow-completedAt">
            <Input
              id="pow-completedAt"
              type="date"
              value={form.completedAt}
              onChange={(e) => set('completedAt', e.target.value)}
            />
          </Field>
        </div>

        <Field
          label={t('pow.field.images')}
          htmlFor="pow-images"
          hint={t('pow.field.images.hint')}
          error={uploadError ?? undefined}
        >
          <div className="flex flex-wrap items-center gap-2">
            {form.images.map((image) => (
              <span key={image} className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={mediaUrl(image)}
                  alt=""
                  className="h-16 w-16 rounded-lg border border-line object-cover"
                />
                <button
                  type="button"
                  onClick={() => set('images', form.images.filter((i) => i !== image))}
                  className="absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full bg-ink text-white"
                  aria-label={t('common.remove')}
                >
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              </span>
            ))}

            {form.images.length < 6 && (
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                disabled={uploading}
                className="grid h-16 w-16 place-items-center rounded-lg border border-dashed border-line bg-cream text-ink-muted hover:border-primary/50"
                aria-label={t('pow.field.images')}
              >
                <ImagePlus className="h-5 w-5" aria-hidden="true" />
              </button>
            )}
          </div>
          <input
            ref={fileRef}
            id="pow-images"
            type="file"
            accept="image/*"
            multiple
            className="sr-only"
            onChange={onFiles}
            disabled={uploading}
          />
          {uploading && <p className="mt-1.5 text-sm text-ink-muted">{t('common.uploading')}</p>}
        </Field>

        <div className="flex flex-wrap gap-3 border-t border-line pt-4">
          <Button type="submit" loading={save.pending} disabled={form.title.trim().length < 2}>
            {item ? t('common.saveChanges') : t('pow.add')}
          </Button>
          <Button type="button" variant="ghost" onClick={onCancel}>
            {t('common.cancel')}
          </Button>
        </div>
      </form>
    </Card>
  );
}
