'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import { Check } from 'lucide-react';
import { Logo } from '@/components/logo';
import { Button, Field, Input, ErrorState } from '@/components/ui';
import { useAuth, homeFor } from '@/lib/auth';
import { useAction } from '@/hooks/useApi';
import { cn } from '@/lib/utils';
import { useI18n } from '@/lib/i18n';

type Role = 'CREATOR' | 'BRAND';

function RegisterForm() {
  const { t } = useI18n();
  const { register, user } = useAuth();
  const router = useRouter();
  const params = useSearchParams();

  const [role, setRole] = React.useState<Role>(params.get('role') === 'brand' ? 'BRAND' : 'CREATOR');
  const [form, setForm] = React.useState({
    name: '',
    email: '',
    password: '',
    companyName: '',
    location: '',
  });

  const action = useAction((input: Parameters<typeof register>[0]) => register(input));

  React.useEffect(() => {
    if (user) router.replace(homeFor(user));
  }, [user, router]);

  function set(key: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const result = await action.run({
      name: form.name,
      email: form.email,
      password: form.password,
      role,
      location: form.location || undefined,
      ...(role === 'BRAND' ? { companyName: form.companyName } : {}),
    });
    if (result) {
      toast.success(t('auth.accountCreated'));
      router.replace(homeFor(result));
    }
  }

  return (
    <div className="min-h-dvh px-5 py-8 sm:px-10">
      <Logo />

      <div className="mx-auto w-full max-w-lg py-10">
        <h1 className="font-display text-3xl font-semibold">
          {role === 'CREATOR' ? t('auth.startCreating') : t('auth.brandAccount')}
        </h1>
        <p className="mt-2 text-ink-soft">
          {role === 'CREATOR'
            ? t('auth.creatorIntro')
            : t('auth.brandIntro')}
        </p>

        <fieldset className="mt-7">
          <legend className="mb-2.5 text-sm font-medium text-ink-soft">{t('auth.joinAs')}</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {(
              [
                ['CREATOR', t('auth.creatorRole'), t('auth.creatorRoleBody')],
                ['BRAND', t('auth.brandRole'), t('auth.brandRoleBody')],
              ] as const
            ).map(([value, title, body]) => (
              <button
                key={value}
                type="button"
                onClick={() => setRole(value)}
                aria-pressed={role === value}
                className={cn(
                  'rounded-xl border p-4 text-left transition-colors',
                  role === value
                    ? 'border-primary bg-primary-soft'
                    : 'border-line bg-white hover:border-ink-muted/40'
                )}
              >
                <span className="flex items-center justify-between">
                  <span className="font-medium text-ink">{title}</span>
                  {role === value && <Check className="h-4 w-4 text-primary" aria-hidden="true" />}
                </span>
                <span className="mt-1 block text-sm text-ink-muted">{body}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <form onSubmit={onSubmit} className="mt-7 space-y-5" noValidate>
          {action.error && <ErrorState message={action.error} />}

          <Field label={t('auth.name')} htmlFor="name" required error={action.fieldErrors.name}>
            <Input id="name" required value={form.name} onChange={set('name')} autoComplete="name" />
          </Field>

          {role === 'BRAND' && (
            <Field
              label={t('auth.company')}
              htmlFor="companyName"
              required
              error={action.fieldErrors.companyName}
            >
              <Input
                id="companyName"
                required
                value={form.companyName}
                onChange={set('companyName')}
                autoComplete="organization"
              />
            </Field>
          )}

          <Field label={t('auth.email')} htmlFor="email" required error={action.fieldErrors.email}>
            <Input
              id="email"
              type="email"
              required
              value={form.email}
              onChange={set('email')}
              autoComplete="email"
            />
          </Field>

          <Field
            label={t('auth.password')}
            htmlFor="password"
            required
            hint={t('auth.passwordHint')}
            error={action.fieldErrors.password}
          >
            <Input
              id="password"
              type="password"
              required
              minLength={8}
              value={form.password}
              onChange={set('password')}
              autoComplete="new-password"
            />
          </Field>

          <Field
            label={t('auth.location')}
            htmlFor="location"
            hint={t('auth.locationHint')}
          >
            <Input
              id="location"
              value={form.location}
              onChange={set('location')}
              placeholder={t('auth.location')}
            />
          </Field>

          <Button type="submit" size="lg" className="w-full" loading={action.pending}>
            {t('auth.create')}
          </Button>

          <p className="text-center text-sm text-ink-muted">
            {t('auth.haveAccount')}{' '}
            <Link href="/login" className="font-medium text-primary hover:underline">
              {t('auth.signIn')}
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <React.Suspense fallback={<div className="p-10 text-ink-muted">Loading...</div>}>
      <RegisterForm />
    </React.Suspense>
  );
}
