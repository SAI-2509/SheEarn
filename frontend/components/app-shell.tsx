'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bell, LogOut, type LucideIcon } from 'lucide-react';
import { Logo } from './logo';
import { Avatar, Button, Badge } from './ui';
import { useAuth } from '@/lib/auth';
import { useI18n, type TranslationKey } from '@/lib/i18n';
import { api } from '@/lib/api';
import { cn, relativeTime } from '@/lib/utils';
import type { Notification } from '@/types';

export interface NavItem {
  href: string;
  /** Translation key for the sidebar label. */
  labelKey: TranslationKey;
  /** Translation key for the shorter mobile tab-bar label. */
  shortKey?: TranslationKey;
  icon: LucideIcon;
  primary?: boolean;
}

/**
 * Application chrome for signed-in users.
 *
 * Desktop gets a persistent sidebar. Mobile gets a bottom tab bar with the five
 * most-used destinations - creators shoot and upload from their phones, so the
 * small screen is a first-class layout rather than a squeezed desktop one.
 */
export function AppShell({
  nav,
  children,
  title,
}: {
  nav: NavItem[];
  children: React.ReactNode;
  title?: string;
}) {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const { t } = useI18n();
  const mobileNav = nav.filter((item) => item.primary).slice(0, 5);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <div className="min-h-dvh bg-cream">
      {/* ------------------------------ Top bar ------------------------------ */}
      <header className="sticky top-0 z-40 border-b border-line bg-white">
        <div className="flex h-16 items-center gap-4 px-4 sm:px-6">
          <Logo href={nav[0]?.href ?? '/'} className="lg:w-52" />

          <div className="flex-1">
            {title && <h1 className="hidden font-display text-lg font-semibold lg:block">{title}</h1>}
          </div>

          <NotificationBell />

          <div className="flex items-center gap-2">
            <span className="hidden text-right sm:block">
              <span className="block text-sm font-medium leading-tight text-ink">{user?.name}</span>
              <span className="block text-xs capitalize leading-tight text-ink-muted">
                {user?.role.toLowerCase()}
              </span>
            </span>
            <Avatar name={user?.name} src={user?.profileImage} size="sm" />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => void logout()}
              aria-label={t('common.signOut')}
              title={t('common.signOut')}
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* ----------------------------- Sidebar ----------------------------- */}
        <aside className="sticky top-16 hidden h-[calc(100dvh-4rem)] w-56 shrink-0 border-r border-line bg-white px-3 py-5 lg:block">
          <nav aria-label="Sections" className="space-y-1">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? 'page' : undefined}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2.5 text-[15px] transition-colors',
                  isActive(item.href)
                    ? 'bg-primary-soft font-medium text-primary-hover'
                    : 'text-ink-soft hover:bg-cream'
                )}
              >
                <item.icon className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
                {t(item.labelKey)}
              </Link>
            ))}
          </nav>
        </aside>

        <main id="main" className="min-w-0 flex-1 pb-24 lg:pb-10">
          {children}
        </main>
      </div>

      {/* --------------------------- Mobile tab bar -------------------------- */}
      <nav
        aria-label="Sections"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] lg:hidden"
      >
        <ul className="grid grid-cols-5">
          {mobileNav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? 'page' : undefined}
                className={cn(
                  'flex flex-col items-center gap-1 py-2.5 text-[11px] leading-tight transition-colors',
                  isActive(item.href) ? 'text-primary' : 'text-ink-muted'
                )}
              >
                <item.icon className="h-5 w-5" aria-hidden="true" />
                <span>{t(item.shortKey ?? item.labelKey)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

/** Page header used inside AppShell content areas. */
export function PageHeader({
  title,
  description,
  action,
  className,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('flex flex-wrap items-start justify-between gap-4', className)}>
      <div>
        <h1 className="font-display text-2xl font-semibold sm:text-3xl">{title}</h1>
        {description && <p className="mt-1.5 max-w-2xl text-ink-soft">{description}</p>}
      </div>
      {action}
    </div>
  );
}

function NotificationBell() {
  const { t } = useI18n();
  const [open, setOpen] = React.useState(false);
  const [items, setItems] = React.useState<Notification[]>([]);
  const [unread, setUnread] = React.useState(0);
  const ref = React.useRef<HTMLDivElement>(null);

  const load = React.useCallback(async () => {
    try {
      const result = await api<{ notifications: Notification[]; unread: number }>('/api/notifications');
      setItems(result.notifications);
      setUnread(result.unread);
    } catch {
      // A failed notification fetch must never break the page.
    }
  }, []);

  React.useEffect(() => {
    void load();
    const interval = window.setInterval(() => void load(), 30_000);
    return () => window.clearInterval(interval);
  }, [load]);

  React.useEffect(() => {
    function onClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  async function markAllRead() {
    await api('/api/notifications/read-all', { method: 'PATCH' }).catch(() => undefined);
    setUnread(0);
    setItems((current) => current.map((n) => ({ ...n, read: true })));
  }

  return (
    <div className="relative" ref={ref}>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={t('common.notifications')}
      >
        <span className="relative">
          <Bell className="h-4.5 w-4.5" aria-hidden="true" />
          {unread > 0 && (
            <span className="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-primary px-1 text-[10px] font-semibold text-white">
              {unread > 9 ? '9+' : unread}
            </span>
          )}
        </span>
      </Button>

      {open && (
        <div className="absolute right-0 top-12 z-50 w-80 rounded-xl border border-line bg-white shadow-lift">
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <h2 className="text-sm font-semibold">{t('common.notifications')}</h2>
            {unread > 0 && (
              <button
                type="button"
                onClick={() => void markAllRead()}
                className="text-xs text-primary hover:underline"
              >
                {t('common.markAllRead')}
              </button>
            )}
          </div>

          {items.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm text-ink-muted">
              {t('common.noNotifications')}
            </p>
          ) : (
            <ul className="max-h-96 overflow-y-auto divide-y divide-line">
              {items.map((item) => (
                <li key={item._id}>
                  {item.link ? <Link
                    href={item.link}
                    onClick={() => {
                      if (!item.read) {
                        void api(`/api/notifications/${item._id}/read`, { method: 'PATCH' });
                        setUnread((count) => Math.max(0, count - 1));
                        setItems((current) =>
                          current.map((notification) =>
                            notification._id === item._id ? { ...notification, read: true } : notification
                          )
                        );
                      }
                      setOpen(false);
                    }}
                    className={cn('block px-4 py-3 transition-colors hover:bg-cream', !item.read && 'bg-primary-soft/40')}
                  >
                    <p className="flex items-center gap-2 text-sm font-medium text-ink">
                      {item.title}
                      {!item.read && <Badge tone="primary">{t('common.new')}</Badge>}
                    </p>
                    <p className="mt-0.5 text-sm leading-snug text-ink-muted">{item.message}</p>
                    <p className="mt-1 text-xs text-ink-muted">{relativeTime(item.createdAt)}</p>
                  </Link> : <div className={cn('block px-4 py-3', !item.read && 'bg-primary-soft/40')}>
                    <p className="flex items-center gap-2 text-sm font-medium text-ink">
                      {item.title}
                      {!item.read && <Badge tone="primary">{t('common.new')}</Badge>}
                    </p>
                    <p className="mt-0.5 text-sm leading-snug text-ink-muted">{item.message}</p>
                    <p className="mt-1 text-xs text-ink-muted">{relativeTime(item.createdAt)}</p>
                  </div>}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
