import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Rupee formatting. Compact by default because these appear inside cards. */
export function inr(amount: number | undefined | null, options?: { decimals?: boolean }) {
  const value = amount ?? 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: options?.decimals ? 2 : 0,
  }).format(value);
}

export function compactNumber(value: number | undefined | null) {
  return new Intl.NumberFormat('en-IN', { notation: 'compact', maximumFractionDigits: 1 }).format(
    value ?? 0
  );
}

export function formatDate(date: string | Date | undefined) {
  if (!date) return '';
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(date));
}

/** "12 days left" / "Closed 3 days ago" - deadlines drive most creator decisions. */
export function daysUntil(date: string | Date | undefined): number {
  if (!date) return 0;
  const diff = new Date(date).getTime() - Date.now();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

export function deadlineLabel(date: string | Date | undefined): string {
  const days = daysUntil(date);
  if (days < 0) return 'Closed';
  if (days === 0) return 'Closes today';
  if (days === 1) return '1 day left';
  return `${days} days left`;
}

export function relativeTime(date: string | Date | undefined): string {
  if (!date) return '';
  const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
  const units: [number, Intl.RelativeTimeFormatUnit][] = [
    [60, 'second'],
    [3600, 'minute'],
    [86400, 'hour'],
    [604800, 'day'],
    [2629800, 'week'],
    [31557600, 'month'],
  ];
  const rtf = new Intl.RelativeTimeFormat('en-IN', { numeric: 'auto' });
  if (seconds < 60) return 'just now';
  for (let i = 1; i < units.length; i++) {
    if (seconds < units[i][0]) {
      return rtf.format(-Math.floor(seconds / units[i - 1][0]), units[i - 1][1]);
    }
  }
  return rtf.format(-Math.floor(seconds / 31557600), 'year');
}

export function initials(name: string | undefined) {
  if (!name) return '?';
  return name
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

/** Human labels for the enums the API speaks in. */
export const LABELS = {
  experience: {
    JUST_STARTING: 'Just starting',
    BEGINNER: 'Beginner',
    INTERMEDIATE: 'Intermediate',
    EXPERIENCED: 'Experienced',
  } as Record<string, string>,
  goal: {
    FIRST_INCOME: 'Earn my first income',
    BUILD_PORTFOLIO: 'Build a portfolio',
    LEARN_MARKETING: 'Learn digital marketing',
    WORK_WITH_BRANDS: 'Work with brands',
    BUILD_BUSINESS: 'Build a business',
    AFFILIATE_EARNINGS: 'Earn through affiliate marketing',
  } as Record<string, string>,
  paymentType: {
    FIXED: 'Fixed payment',
    AFFILIATE: 'Commission only',
    PERFORMANCE: 'Performance based',
    FIXED_PLUS_AFFILIATE: 'Fixed + commission',
    LICENSING: 'Content licensing',
  } as Record<string, string>,
  applicationStatus: {
    PENDING: 'Waiting for review',
    SHORTLISTED: 'Shortlisted',
    APPROVED: 'Selected - create your content',
    REJECTED: 'Not selected',
    SUBMITTED: 'Content submitted',
    CONTENT_APPROVED: 'Approved and paid',
  } as Record<string, string>,
  transactionType: {
    UGC_PAYMENT: 'Content payment',
    AFFILIATE_COMMISSION: 'Affiliate commission',
    PERFORMANCE_BONUS: 'Performance bonus',
    LICENSING_PAYMENT: 'Licensing payment',
    PLATFORM_FEE: 'Platform fee',
  } as Record<string, string>,
};
