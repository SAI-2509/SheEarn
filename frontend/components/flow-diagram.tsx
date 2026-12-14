'use client';

import { ArrowDown, RotateCcw } from 'lucide-react';
import { Card } from './ui';
import { useI18n, type LocalizedText } from '@/lib/i18n';
import { cn } from '@/lib/utils';

export interface FlowChart {
  title?: LocalizedText;
  shape?: 'vertical' | 'cycle';
  nodes: { label: LocalizedText; note?: LocalizedText }[];
}

/**
 * A step-by-step diagram attached to a learning module.
 *
 * Deliberately built from the existing card, colour and type tokens rather
 * than a charting library - the project already has Recharts, but that is for
 * data series, not process diagrams. This reads top-to-bottom on every screen
 * size, which is what a process actually is.
 */
export function FlowDiagram({ flow, className }: { flow: FlowChart; className?: string }) {
  const { tc, t } = useI18n();
  if (!flow?.nodes?.length) return null;

  const isCycle = flow.shape === 'cycle';

  return (
    <Card className={cn('bg-cream/60 p-5', className)}>
      <h3 className="text-sm font-medium text-ink-muted">
        {flow.title ? tc(flow.title) : t('learn.flow')}
      </h3>

      <ol className="mt-4 space-y-0">
        {flow.nodes.map((node, index) => (
          <li key={index}>
            <div className="flex items-start gap-3 rounded-lg border border-line bg-white p-3.5 shadow-card">
              <span
                aria-hidden="true"
                className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary-soft text-xs font-semibold text-primary-hover"
              >
                {index + 1}
              </span>
              <div className="min-w-0">
                <p className="text-[15px] font-medium leading-snug text-ink">{tc(node.label)}</p>
                {node.note && (
                  <p className="mt-0.5 text-sm leading-snug text-ink-muted">{tc(node.note)}</p>
                )}
              </div>
            </div>

            {index < flow.nodes.length - 1 && (
              <div className="flex justify-center py-1.5" aria-hidden="true">
                <ArrowDown className="h-4 w-4 text-ink-muted" />
              </div>
            )}
          </li>
        ))}
      </ol>

      {isCycle && (
        <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-ink-muted">
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          {tc(flow.nodes[0].label)}
        </p>
      )}
    </Card>
  );
}
