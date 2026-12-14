'use client';

import { LayoutDashboard, Megaphone, Users, FileText, Sparkles, Building2 } from 'lucide-react';
import { AppShell, type NavItem } from '@/components/app-shell';
import { useRequireRole } from '@/lib/auth';
import { Spinner } from '@/components/ui';

const nav: NavItem[] = [
  { href: '/brand/dashboard', labelKey: 'nav.dashboard', shortKey: 'nav.dashboard.short', icon: LayoutDashboard, primary: true },
  { href: '/brand/campaigns', labelKey: 'nav.campaigns', icon: Megaphone, primary: true },
  { href: '/brand/applications', labelKey: 'nav.brandApplications', shortKey: 'nav.brandApplications.short', icon: FileText, primary: true },
  { href: '/brand/creators', labelKey: 'nav.creators', shortKey: 'nav.creators.short', icon: Users, primary: true },
  { href: '/brand/assistant', labelKey: 'nav.assistant', shortKey: 'nav.assistant.short', icon: Sparkles, primary: true },
  { href: '/brand/profile', labelKey: 'nav.brandProfile', icon: Building2 },
];

export default function BrandLayout({ children }: { children: React.ReactNode }) {
  const { loading } = useRequireRole('BRAND');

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
