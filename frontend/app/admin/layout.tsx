'use client';

import { LayoutDashboard, Users, Megaphone, Receipt, Settings } from 'lucide-react';
import { AppShell, type NavItem } from '@/components/app-shell';
import { useRequireRole } from '@/lib/auth';
import { Spinner } from '@/components/ui';

const nav: NavItem[] = [
  { href: '/admin', labelKey: 'nav.overview', shortKey: 'nav.dashboard.short', icon: LayoutDashboard, primary: true },
  { href: '/admin/users', labelKey: 'nav.users', icon: Users, primary: true },
  { href: '/admin/campaigns', labelKey: 'nav.campaigns', icon: Megaphone, primary: true },
  { href: '/admin/transactions', labelKey: 'nav.transactions', shortKey: 'nav.transactions.short', icon: Receipt, primary: true },
  { href: '/admin/profile', labelKey: 'nav.profileSettings', icon: Settings },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { loading } = useRequireRole('ADMIN');

  if (loading) {
    return (
      <div className="grid min-h-dvh place-items-center text-ink-muted">
        <Spinner className="h-6 w-6" />
        <span className="sr-only">Loading</span>
      </div>
    );
  }

  return <AppShell nav={nav}>{children}</AppShell>;
}
