'use client';

import { Sparkles, Info } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useI18n } from '@/lib/i18n';

/**
 * Every AI surface says where the answer came from.
 *
 * The backend falls back for two reasons - no API key configured, or the
 * provider could not be reached - so the wording covers both rather than
 * asserting a cause it cannot know from here.
 */
export function AISourceNotice({ fallback, className }: { fallback: boolean; className?: string }) {
  const { t } = useI18n();

  if (fallback) {
    return (
      <p
        className={cn(
          'flex items-start gap-2 rounded-lg bg-warn-soft px-3.5 py-2.5 text-sm text-warn',
          className
        )}
      >
        <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <span>
          <strong className="font-medium">{t('ai.fallback.title')}</strong> {t('ai.fallback.body')}
        </span>
      </p>
    );
  }

  return (
    <p
      className={cn(
        'flex items-center gap-2 rounded-lg bg-sky-soft px-3.5 py-2.5 text-sm text-sky',
        className
      )}
    >
      <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
      {t('ai.live')}
    </p>
  );
}
