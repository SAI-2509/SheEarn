import { Info } from 'lucide-react';
import { Card, Progress } from './ui';
import type { ScoreBreakdown } from '@/types';
import { useI18n } from '@/lib/i18n';

/**
 * The creator score, shown with its full breakdown.
 *
 * Showing how the number is built matters: a creator should always be able to
 * see what would move it, and a brand should be able to see what it means.
 */
export function CreatorScoreCard({ breakdown }: { breakdown: ScoreBreakdown }) {
  const { t } = useI18n();
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-sm font-medium text-ink-muted">{t('score.title')}</h2>
          <p className="mt-1 font-display text-3xl font-semibold">
            {breakdown.total}
            <span className="text-lg font-normal text-ink-muted">/100</span>
          </p>
        </div>
        <p className="flex max-w-[14rem] items-start gap-1.5 text-xs text-ink-muted">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          Built from your work, not your follower count.
        </p>
      </div>

      <dl className="mt-5 space-y-3.5">
        {breakdown.components.map((component) => (
          <div key={component.label}>
            <div className="flex items-baseline justify-between gap-3">
              <dt className="text-sm font-medium text-ink">{component.label}</dt>
              <dd className="text-sm tabular-nums text-ink-muted">
                {component.points}/{component.max}
              </dd>
            </div>
            <Progress
              value={(component.points / component.max) * 100}
              tone="moss"
              className="mt-1.5 h-1.5"
              label={`${component.label}: ${component.points} of ${component.max}`}
            />
            <p className="mt-1 text-xs text-ink-muted">{component.hint}</p>
          </div>
        ))}
      </dl>
    </Card>
  );
}
