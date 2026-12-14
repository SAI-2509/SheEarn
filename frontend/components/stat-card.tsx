import * as React from 'react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

export function StatCard({
  label,
  value,
  hint,
  icon: Icon,
  tone = 'neutral',
  className,
}: {
  label: string;
  value: string | number;
  hint?: string;
  icon?: LucideIcon;
  tone?: 'neutral' | 'primary' | 'moss' | 'sky' | 'clay';
  className?: string;
}) {
  const tones = {
    neutral: 'bg-line/60 text-ink-soft',
    primary: 'bg-primary-soft text-primary-hover',
    moss: 'bg-moss-soft text-moss',
    sky: 'bg-sky-soft text-sky',
    clay: 'bg-clay-soft text-clay',
  };

  return (
    <div className={cn('flex h-full flex-col rounded-xl border border-line bg-white p-5 shadow-card', className)}>
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm text-ink-muted">{label}</p>
        {Icon && (
          <span className={cn('grid h-8 w-8 shrink-0 place-items-center rounded-lg', tones[tone])}>
            <Icon className="h-4 w-4" aria-hidden="true" />
          </span>
        )}
      </div>
      <p className="mt-2 font-display text-2xl font-semibold leading-tight text-ink sm:text-[28px]">
        {value}
      </p>
      {hint && <p className="mt-auto pt-1 text-sm leading-snug text-ink-muted">{hint}</p>}
    </div>
  );
}
