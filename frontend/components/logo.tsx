import Link from 'next/link';
import { IndianRupee } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * SheEarn wordmark.
 *
 * Keeps the existing badge shape and primary colour; the mark is the rupee
 * glyph from the icon set already used across the app, so no new icon
 * dependency is introduced.
 */
export function Logo({ className, href = '/' }: { className?: string; href?: string }) {
  return (
    <Link href={href} className={cn('inline-flex items-center gap-2.5', className)}>
      <span
        aria-hidden="true"
        className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-primary text-white"
      >
        <IndianRupee className="h-4 w-4" strokeWidth={2.5} />
      </span>
      <span className="font-display text-xl font-semibold tracking-tight text-ink">
        She<span className="text-primary">Earn</span>
      </span>
      <span className="sr-only">SheEarn home</span>
    </Link>
  );
}
