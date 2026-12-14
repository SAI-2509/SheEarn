'use client';

import Link from 'next/link';
import * as React from 'react';
import { Menu, X } from 'lucide-react';
import { Logo } from './logo';
import { Button, Avatar } from './ui';
import { useAuth, homeFor } from '@/lib/auth';

const links = [
  { href: '/opportunities', label: 'Find opportunities' },
  { href: '/learn', label: 'Learn' },
  { href: '/#for-brands', label: 'For brands' },
  { href: '/#how-it-works', label: 'How it works' },
];

export function SiteHeader() {
  const { user, loading } = useAuth();
  const [open, setOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-cream/90 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-8">
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-6 md:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-ink-soft transition-colors hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="hidden items-center gap-2 md:flex">
          {loading ? (
            <div className="h-9 w-40 rounded-lg bg-line/50" aria-hidden="true" />
          ) : user ? (
            <Button asChild variant="secondary" size="sm">
              <Link href={homeFor(user)}>
                <Avatar name={user.name} size="sm" className="-ml-1" />
                Go to dashboard
              </Link>
            </Button>
          ) : (
            <>
              <Button asChild variant="ghost" size="sm">
                <Link href="/login">Sign in</Link>
              </Button>
              <Button asChild size="sm">
                <Link href="/register">Start creating</Link>
              </Button>
            </>
          )}
        </div>

        <div className="flex items-center gap-1 md:hidden">
        <button
          type="button"
          className="-mr-2 grid h-10 w-10 place-items-center rounded-lg text-ink-soft"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="border-t border-line bg-cream md:hidden">
          <nav aria-label="Main" className="container-page flex flex-col py-3">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-3 text-[15px] text-ink-soft hover:bg-line/40"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-2 border-t border-line pt-4">
              {user ? (
                <Button asChild>
                  <Link href={homeFor(user)}>Go to dashboard</Link>
                </Button>
              ) : (
                <>
                  <Button asChild>
                    <Link href="/register">Start creating</Link>
                  </Button>
                  <Button asChild variant="secondary">
                    <Link href="/login">Sign in</Link>
                  </Button>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
