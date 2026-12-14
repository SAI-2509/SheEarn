'use client';

import Link from 'next/link';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { OpportunitiesBrowser } from '@/components/opportunities-browser';
import { Button, Card } from '@/components/ui';
import { useAuth } from '@/lib/auth';

export default function PublicOpportunitiesPage() {
  const { user } = useAuth();

  return (
    <>
      <SiteHeader />
      <main id="main" className="container-page space-y-6 py-10">
        <div>
          <h1 className="font-display text-3xl font-semibold sm:text-4xl">Open opportunities</h1>
          <p className="mt-2 max-w-2xl text-ink-soft">
            Browse what brands are looking for right now. Create a free account to apply and to see how
            well each one matches your skills.
          </p>
        </div>

        {!user && (
          <Card className="flex flex-wrap items-center justify-between gap-4 border-primary/20 bg-primary-soft/40 p-5">
            <p className="text-sm text-ink-soft">
              Sign in to see your personal match score on each opportunity and to apply.
            </p>
            <div className="flex gap-3">
              <Button asChild size="sm">
                <Link href="/register">Create an account</Link>
              </Button>
              <Button asChild size="sm" variant="secondary">
                <Link href="/login">Sign in</Link>
              </Button>
            </div>
          </Card>
        )}

        <OpportunitiesBrowser hrefBase="/opportunities" />
      </main>
      <SiteFooter />
    </>
  );
}
