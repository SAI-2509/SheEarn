'use client';

import * as React from 'react';
import { toast } from 'sonner';
import { PageHeader } from '@/components/app-shell';
import { ProfilePhotoField } from '@/components/profile-photo';
import { Button, Card, ErrorState, Field, Input, Select, Skeleton, Textarea } from '@/components/ui';
import { useApi, useAction } from '@/hooks/useApi';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { useI18n } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import type { CreatorProfile, AuthUser } from '@/types';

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
];

export default function CreatorProfilePage() {
  const { data, loading, error, reload } = useApi<{
    user: AuthUser;
    profile: CreatorProfile;
  }>('/api/creators/profile');
  const { refresh } = useAuth();
  const { t } = useI18n();

  const [form, setForm] = React.useState({
    name: '',
    bio: '',
    location: '',
    profileImage: '',
    followers: '0',
    availability: 'AVAILABLE',
    experienceLevel: 'BEGINNER',
    instagram: '',
    youtube: '',
    website: '',
    contactEmail: '',
    contactPhone: '',
    contactLocation: '',
    contactInstagram: '',
    contactLinkedin: '',
    contactYoutube: '',
    contactWebsite: '',
  });
  const [skills, setSkills] = React.useState<string[]>([]);
  const [categories, setCategories] = React.useState<string[]>([]);
  const [contactError, setContactError] = React.useState('');

  const save = useAction((body: Record<string, unknown>) =>
    api('/api/creators/profile', { method: 'PUT', body })
  );

  React.useEffect(() => {
    if (!data) return;
    setForm({
      name: data.user.name ?? '',
      bio: data.profile.bio ?? '',
      location: data.user.location ?? '',
      profileImage: data.user.profileImage ?? '',
      followers: String(data.profile.followers ?? 0),
      availability: data.profile.availability ?? 'AVAILABLE',
      experienceLevel: data.profile.experienceLevel ?? 'BEGINNER',
      instagram: data.profile.socialLinks?.instagram ?? '',
      youtube: data.profile.socialLinks?.youtube ?? '',
      website: data.profile.socialLinks?.website ?? '',
      contactEmail: data.profile.contactDetails?.email ?? '',
      contactPhone: data.profile.contactDetails?.phone ?? '',
      contactLocation: data.profile.contactDetails?.location ?? data.user.location ?? '',
      contactInstagram: data.profile.contactDetails?.instagram ?? '',
      contactLinkedin: data.profile.contactDetails?.linkedin ?? '',
      contactYoutube: data.profile.contactDetails?.youtube ?? '',
      contactWebsite: data.profile.contactDetails?.website ?? '',
    });
    setSkills(data.profile.skills ?? []);
    setCategories(data.profile.categories ?? []);
  }, [data]);

  /** Saves the photo immediately so it is never lost if the form is abandoned. */
  async function onPhotoChange(url: string) {
    setForm((f) => ({ ...f, profileImage: url }));
    const result = await save.run({ profileImage: url });
    if (result) {
      await refresh();
      reload();
    }
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setContactError('');
    if (form.contactEmail && !/^\S+@\S+\.\S+$/.test(form.contactEmail)) {
      setContactError(t('profile.contact.email.invalid'));
      return;
    }
    if (form.contactPhone && !/^[+()\d\s.-]{7,25}$/.test(form.contactPhone)) {
      setContactError(t('profile.contact.phone.invalid'));
      return;
    }
    const contactUrls = [form.contactInstagram, form.contactLinkedin, form.contactYoutube, form.contactWebsite];
    if (contactUrls.some((value) => value && !/^https?:\/\//i.test(value))) {
      setContactError(t('profile.contact.url.invalid'));
      return;
    }
    const result = await save.run({
      name: form.name,
      bio: form.bio,
      location: form.location,
      profileImage: form.profileImage,
      followers: Number(form.followers),
      availability: form.availability,
      experienceLevel: form.experienceLevel,
      skills,
      categories,
      socialLinks: {
        instagram: form.instagram,
        youtube: form.youtube,
        website: form.website,
      },
      contactDetails: {
        email: form.contactEmail,
        phone: form.contactPhone,
        location: form.contactLocation,
        instagram: form.contactInstagram,
        linkedin: form.contactLinkedin,
        youtube: form.contactYoutube,
        website: form.contactWebsite,
      },
    });
    if (result) {
      toast.success(t('profile.saved'));
      await refresh();
      reload();
    }
  }

  function toggle(list: string[], setList: (v: string[]) => void, value: string) {
    setList(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
  }

  if (loading) {
    return (
      <div className="container-page max-w-3xl space-y-6 py-6 sm:py-8">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-[32rem]" />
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
    <div className="container-page max-w-3xl space-y-6 py-6 sm:py-8">
      <PageHeader title={t('profile.title')} description={t('profile.subtitle')} />

      <Card className="p-5 sm:p-6">
        <form onSubmit={onSubmit} className="space-y-6" noValidate>
          {save.error && <ErrorState message={save.error} />}
          {contactError && <p className="text-sm text-danger">{contactError}</p>}

          <ProfilePhotoField
            name={form.name}
            value={form.profileImage}
            onChange={onPhotoChange}
            disabled={save.pending}
          />

          <Field label={t('profile.name')} htmlFor="name" required error={save.fieldErrors.name}>
            <Input
              id="name"
              required
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            />
          </Field>

          <Field
            label={t('profile.about')}
            htmlFor="bio"
            hint={t('profile.about.hint')}
            error={save.fieldErrors.bio}
          >
            <Textarea
              id="bio"
              rows={5}
              value={form.bio}
              onChange={(e) => setForm((f) => ({ ...f, bio: e.target.value }))}
            />
          </Field>

          <fieldset>
            <legend className="mb-2 text-sm font-medium text-ink-soft">{t('profile.skills')}</legend>
            <div className="flex flex-wrap gap-2">
              {SKILLS.map((skill) => (
                <button
                  key={skill}
                  type="button"
                  aria-pressed={skills.includes(skill)}
                  onClick={() => toggle(skills, setSkills, skill)}
                  className={cn(
                    'rounded-full border px-3.5 py-2 text-sm transition-colors',
                    skills.includes(skill)
                      ? 'border-primary bg-primary text-white'
                      : 'border-line bg-white text-ink-soft hover:border-ink-muted/50'
                  )}
                >
                  {skill}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-2 text-sm font-medium text-ink-soft">
              {t('profile.categories')}
            </legend>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  aria-pressed={categories.includes(category)}
                  onClick={() => toggle(categories, setCategories, category)}
                  className={cn(
                    'rounded-full border px-3.5 py-2 text-sm transition-colors',
                    categories.includes(category)
                      ? 'border-clay bg-clay text-white'
                      : 'border-line bg-white text-ink-soft hover:border-ink-muted/50'
                  )}
                >
                  {category}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label={t('profile.experience')} htmlFor="experienceLevel">
              <Select
                id="experienceLevel"
                value={form.experienceLevel}
                onChange={(e) => setForm((f) => ({ ...f, experienceLevel: e.target.value }))}
              >
                <option value="JUST_STARTING">{t('experience.JUST_STARTING')}</option>
                <option value="BEGINNER">{t('experience.BEGINNER')}</option>
                <option value="INTERMEDIATE">{t('experience.INTERMEDIATE')}</option>
                <option value="EXPERIENCED">{t('experience.EXPERIENCED')}</option>
              </Select>
            </Field>

            <Field label={t('profile.availability')} htmlFor="availability">
              <Select
                id="availability"
                value={form.availability}
                onChange={(e) => setForm((f) => ({ ...f, availability: e.target.value }))}
              >
                <option value="AVAILABLE">{t('profile.availability.available')}</option>
                <option value="BUSY">{t('profile.availability.busy')}</option>
                <option value="UNAVAILABLE">{t('profile.availability.unavailable')}</option>
              </Select>
            </Field>

            <Field label={t('profile.location')} htmlFor="location">
              <Input
                id="location"
                value={form.location}
                onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
              />
            </Field>

            <Field label={t('profile.followers')} htmlFor="followers" hint={t('profile.followers.hint')}>
              <Input
                id="followers"
                type="number"
                min={0}
                value={form.followers}
                onChange={(e) => setForm((f) => ({ ...f, followers: e.target.value }))}
              />
            </Field>
          </div>

          <fieldset className="space-y-4 border-t border-line pt-5">
            <legend className="font-display text-lg font-semibold">{t('profile.contact.title')}</legend>
            <p className="text-sm text-ink-soft">{t('profile.contact.hint')}</p>
            <div className="grid gap-5 sm:grid-cols-2">
            <Field label={t('profile.contact.email')} htmlFor="contactEmail">
              <Input
                id="contactEmail"
                type="email"
                value={form.contactEmail}
                onChange={(e) => setForm((f) => ({ ...f, contactEmail: e.target.value }))}
              />
            </Field>
            <Field label={t('profile.contact.phone')} htmlFor="contactPhone">
              <Input
                id="contactPhone"
                type="tel"
                value={form.contactPhone}
                onChange={(e) => setForm((f) => ({ ...f, contactPhone: e.target.value }))}
              />
            </Field>
            <Field label={t('profile.contact.location')} htmlFor="contactLocation">
              <Input
                id="contactLocation"
                value={form.contactLocation}
                onChange={(e) => setForm((f) => ({ ...f, contactLocation: e.target.value }))}
              />
            </Field>
            <Field label={t('profile.contact.instagram')} htmlFor="contactInstagram">
              <Input id="contactInstagram" type="url" value={form.contactInstagram} onChange={(e) => setForm((f) => ({ ...f, contactInstagram: e.target.value }))} placeholder="https://instagram.com/..." />
            </Field>
            <Field label={t('profile.contact.linkedin')} htmlFor="contactLinkedin">
              <Input id="contactLinkedin" type="url" value={form.contactLinkedin} onChange={(e) => setForm((f) => ({ ...f, contactLinkedin: e.target.value }))} placeholder="https://linkedin.com/in/..." />
            </Field>
            <Field label={t('profile.contact.youtube')} htmlFor="contactYoutube">
              <Input id="contactYoutube" type="url" value={form.contactYoutube} onChange={(e) => setForm((f) => ({ ...f, contactYoutube: e.target.value }))} placeholder="https://youtube.com/@..." />
            </Field>
            <Field label={t('profile.contact.website')} htmlFor="contactWebsite">
              <Input id="contactWebsite" type="url" value={form.contactWebsite} onChange={(e) => setForm((f) => ({ ...f, contactWebsite: e.target.value }))} placeholder="https://example.com" />
            </Field>
            </div>
          </fieldset>

          <Button type="submit" size="lg" loading={save.pending}>
            {t('common.saveChanges')}
          </Button>
        </form>
      </Card>
    </div>
  );
}
