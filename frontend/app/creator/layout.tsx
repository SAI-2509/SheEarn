'use client';

import {
  LayoutDashboard,
  Compass,
  FileText,
  IndianRupee,
  Link2,
  BarChart3,
  UserCircle,
  Sparkles,
  Settings,
} from 'lucide-react';
import { AppShell, type NavItem } from '@/components/app-shell';
import { useRequireRole } from '@/lib/auth';
import { Spinner } from '@/components/ui';

const nav: NavItem[] = [
  { href: '/creator/dashboard', labelKey: 'nav.dashboard', shortKey: 'nav.dashboard.short', icon: LayoutDashboard, primary: true },
  { href: '/creator/opportunities', labelKey: 'nav.opportunities', shortKey: 'nav.opportunities.short', icon: Compass, primary: true },
  { href: '/creator/applications', labelKey: 'nav.applications', shortKey: 'nav.applications.short', icon: FileText, primary: true },
  { href: '/creator/earnings', labelKey: 'nav.earnings', shortKey: 'nav.earnings.short', icon: IndianRupee, primary: true },
  { href: '/creator/affiliate', labelKey: 'nav.affiliate', icon: Link2 },
  { href: '/creator/performance', labelKey: 'nav.performance', icon: BarChart3 },
  { href: '/creator/coach', labelKey: 'nav.coach', icon: Sparkles },
  { href: '/creator/portfolio', labelKey: 'nav.portfolio', shortKey: 'nav.portfolio.short', icon: UserCircle, primary: true },
  { href: '/creator/profile', labelKey: 'nav.profileSettings', icon: Settings },
];

export default function CreatorLayout({ children }: { children: React.ReactNode }) {
  const { loading } = useRequireRole('CREATOR');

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
