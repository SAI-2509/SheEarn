'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import { Logo } from '@/components/logo';
import { Button, Card, Field, Input, ErrorState } from '@/components/ui';
import { useAuth, homeFor } from '@/lib/auth';
import { useAction } from '@/hooks/useApi';
import { useI18n } from '@/lib/i18n';

const demoAccounts = [
  { label: 'Creator with earnings', email: 'priya@sheearn.demo', note: 'portfolio, affiliate income' },
  { label: 'Creator just starting', email: 'sneha@sheearn.demo', note: 'no earnings yet' },
  { label: 'Brand', email: 'hello@glowher.demo', note: 'live campaign, applications waiting' },
  { label: 'Admin', email: 'admin@sheearn.demo', note: 'platform overview' },
];

function LoginForm() {
  const { t } = useI18n();
  const { login, user } = useAuth();
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get('next');

  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const action = useAction(({ email, password }: { email: string; password: string }) =>
    login(email, password)
  );

  React.useEffect(() => {
    if (user) router.replace(next || homeFor(user));
  }, [user, router, next]);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const result = await action.run({ email, password });
    if (result) {
      toast.success(`${t('auth.welcome')}, ${result.name.split(' ')[0]}`);
      router.replace(next || homeFor(result));
    }
  }

  function useDemo(demoEmail: string) {
    setEmail(demoEmail);
    setPassword('demo1234');
  }

  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <div className="flex flex-col px-5 py-8 sm:px-10">
        <Logo />

        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-10">
          <h1 className="font-display text-3xl font-semibold">{t('auth.welcome')}</h1>
          <p className="mt-2 text-ink-soft">{t('auth.signInBody')}</p>

          <form onSubmit={onSubmit} className="mt-8 space-y-5" noValidate>
            {action.error && <ErrorState message={action.error} />}

            <Field label={t('auth.email')} htmlFor="email" required error={action.fieldErrors.email}>
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={!!action.fieldErrors.email}
              />
            </Field>

            <Field label={t('auth.password')} htmlFor="password" required error={action.fieldErrors.password}>
              <Input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                aria-invalid={!!action.fieldErrors.password}
              />
            </Field>

            <Button type="submit" size="lg" className="w-full" loading={action.pending}>
              {t('auth.signIn')}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-ink-muted">
            {t('auth.newHere')}{' '}
            <Link href="/register" className="font-medium text-primary hover:underline">
              {t('auth.createAccount')}
            </Link>
          </p>
        </div>
      </div>

      {/* Demo accounts are the fastest route into the product for a reviewer. */}
      <div className="border-t border-line bg-white px-5 py-10 sm:px-10 lg:border-l lg:border-t-0">
        <div className="mx-auto w-full max-w-md lg:pt-24">
          <h2 className="font-display text-xl font-semibold">{t('common.demo')} accounts</h2>
          <p className="mt-2 text-sm text-ink-muted">
            This is a prototype seeded with fictional data. Pick an account to fill the form - the
            password is <code className="rounded bg-cream px-1.5 py-0.5 text-ink">demo1234</code>.
          </p>

          <ul className="mt-5 space-y-2.5">
            {demoAccounts.map((account) => (
              <li key={account.email}>
                <Card className="p-0">
                  <button
                    type="button"
                    onClick={() => useDemo(account.email)}
                    className="flex w-full items-center justify-between gap-4 rounded-xl px-4 py-3.5 text-left transition-colors hover:bg-cream"
                  >
                    <span>
                      <span className="block text-sm font-medium text-ink">{account.label}</span>
                      <span className="block text-xs text-ink-muted">{account.email}</span>
                    </span>
                    <span className="shrink-0 text-xs text-ink-muted">{account.note}</span>
                  </button>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <React.Suspense fallback={<div className="p-10 text-ink-muted">Loading...</div>}>
      <LoginForm />
    </React.Suspense>
  );
}
