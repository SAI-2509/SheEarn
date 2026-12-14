'use client';

import * as React from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import { ArrowLeft, Check, Clock, CheckCircle2, Lightbulb, ListChecks, Layers } from 'lucide-react';
import { Badge, Button, Card, ErrorState, Progress, Skeleton } from '@/components/ui';
import { FlowDiagram, type FlowChart } from '@/components/flow-diagram';
import { useApi, useAction } from '@/hooks/useApi';
import { api } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { useI18n, type LocalizedText } from '@/lib/i18n';
import { cn } from '@/lib/utils';

interface CourseModule {
  _id: string;
  title: LocalizedText;
  durationMinutes: number;
  summary: LocalizedText;
  content: LocalizedText;
  keyConcepts: LocalizedText[];
  examples: LocalizedText[];
  steps: LocalizedText[];
  keyTakeaways: LocalizedText[];
  flow?: FlowChart;
}

interface CourseDetail {
  _id: string;
  slug: string;
  title: LocalizedText;
  description: LocalizedText;
  category: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  durationMinutes: number;
  modules: CourseModule[];
  progress: { completedLessons: string[]; progressPercentage: number } | null;
}

export function CourseView({ slug, backHref }: { slug: string; backHref: string }) {
  const { data, loading, error, reload } = useApi<CourseDetail>(`/api/learning/courses/${slug}`);
  const { user } = useAuth();
  const { t, tc } = useI18n();
  const [activeIndex, setActiveIndex] = React.useState(0);
  const moduleRef = React.useRef<HTMLDivElement>(null);

  const complete = useAction((body: { courseId: string; moduleId: string }) =>
    api<{ progress: { progressPercentage: number }; creatorScore: number }>(
      `/api/learning/courses/${body.courseId}/complete-lesson`,
      // The API field is still `lessonId`; it carries the module id.
      { method: 'POST', body: { lessonId: body.moduleId } }
    )
  );

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-10 w-2/3" />
        <Skeleton className="h-96" />
      </div>
    );
  }

  if (error || !data) {
    return <ErrorState message={error ?? t('state.error.generic')} onRetry={reload} />;
  }

  const completedIds = new Set(data.progress?.completedLessons ?? []);
  const activeModule = data.modules[activeIndex];
  const isComplete = activeModule ? completedIds.has(activeModule._id) : false;
  const progress = data.progress?.progressPercentage ?? 0;
  const isCreator = user?.role === 'CREATOR';

  function goToModule(index: number) {
    setActiveIndex(index);
    // Keep the reader at the top of the module they just switched to.
    moduleRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  async function markComplete() {
    if (!activeModule || !data) return;
    const result = await complete.run({ courseId: data._id, moduleId: activeModule._id });
    if (result) {
      toast.success(
        result.progress.progressPercentage === 100
          ? t('learn.courseComplete')
          : t('learn.moduleComplete')
      );
      reload();
      if (activeIndex < data.modules.length - 1) goToModule(activeIndex + 1);
    }
  }

  return (
    <div className="space-y-6">
      <Link
        href={backHref}
        className="inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        {t('learn.backToCourses')}
      </Link>

      {/* ------------------------------- Header ------------------------------- */}
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone={data.difficulty === 'Beginner' ? 'success' : 'info'}>{data.difficulty}</Badge>
          <Badge tone="outline">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {t('learn.minutes', { count: data.durationMinutes })}
          </Badge>
          <Badge tone="outline">
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            {t('learn.modules', { count: data.modules.length })}
          </Badge>
          {progress === 100 && (
            <Badge tone="success">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              {t('learn.completed')}
            </Badge>
          )}
        </div>
        <h1 className="mt-3 font-display text-2xl font-semibold sm:text-3xl">{tc(data.title)}</h1>
        <p className="mt-2 max-w-2xl leading-relaxed text-ink-soft">{tc(data.description)}</p>
      </div>

      {isCreator && (
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-sm">
            <span className="text-ink-muted">
              {t('learn.moduleProgress', { done: completedIds.size, total: data.modules.length })}
            </span>
            <span className="font-medium">{progress}%</span>
          </div>
          <Progress value={progress} className="mt-2" label={tc(data.title)} />
        </div>
      )}

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)]">
        {/* ---------------------------- Module list --------------------------- */}
        <nav aria-label={t('learn.modulesHeading')} className="min-w-0">
          <Card className="p-3 lg:sticky lg:top-24">
            <h2 className="px-2 pb-2 pt-1 text-xs font-semibold uppercase tracking-wide text-ink-muted">
              {t('learn.modulesHeading')}
            </h2>
            <ol className="space-y-1">
              {data.modules.map((item, index) => {
                const done = completedIds.has(item._id);
                return (
                  <li key={item._id}>
                    <button
                      type="button"
                      onClick={() => goToModule(index)}
                      aria-current={index === activeIndex ? 'true' : undefined}
                      className={cn(
                        'flex w-full items-start gap-2.5 rounded-lg px-3 py-2.5 text-left text-sm transition-colors',
                        index === activeIndex
                          ? 'bg-primary-soft font-medium text-primary-hover'
                          : 'text-ink-soft hover:bg-cream'
                      )}
                    >
                      <span
                        className={cn(
                          'mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border text-[10px]',
                          done ? 'border-moss bg-moss text-white' : 'border-line text-ink-muted'
                        )}
                        aria-hidden="true"
                      >
                        {done ? <Check className="h-3 w-3" /> : index + 1}
                      </span>
                      <span className="min-w-0">
                        <span className="block leading-snug">{tc(item.title)}</span>
                        <span className="mt-0.5 block text-xs text-ink-muted">
                          {t('learn.minutes', { count: item.durationMinutes })}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </Card>
        </nav>

        {/* ------------------------------ Module ------------------------------ */}
        {activeModule && (
          <div ref={moduleRef} className="min-w-0 space-y-5 scroll-mt-24">
            <Card className="p-5 sm:p-6">
              <p className="text-sm text-ink-muted">
                {t('learn.moduleOf', { current: activeIndex + 1, total: data.modules.length })}
              </p>
              <h2 className="mt-1 font-display text-xl font-semibold sm:text-2xl">
                {tc(activeModule.title)}
              </h2>

              {/* Short explanation */}
              <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{tc(activeModule.summary)}</p>

              {/* Detailed explanation */}
              <section className="mt-6" aria-labelledby={`detail-${activeModule._id}`}>
                <h3
                  id={`detail-${activeModule._id}`}
                  className="text-xs font-semibold uppercase tracking-wide text-ink-muted"
                >
                  {t('learn.detailedExplanation')}
                </h3>
                <div className="mt-2 leading-relaxed text-ink-soft">
                  {tc(activeModule.content)
                    .split('\n\n')
                    .map((paragraph, i) => (
                      <p key={i} className="mt-3 first:mt-0">
                        {paragraph}
                      </p>
                    ))}
                </div>
              </section>
            </Card>

            {/* Visual explanation */}
            {activeModule.flow && <FlowDiagram flow={activeModule.flow} />}

            {/* Key concepts + steps sit side by side on wide screens */}
            <div className="grid items-start gap-5 md:grid-cols-2">
              {activeModule.keyConcepts?.length > 0 && (
                <Card className="h-full p-5">
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-ink">
                    <Lightbulb className="h-4 w-4 text-clay" aria-hidden="true" />
                    {t('learn.keyConcepts')}
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {activeModule.keyConcepts.map((concept, i) => (
                      <li key={i} className="flex gap-2 text-sm leading-relaxed text-ink-soft">
                        <span aria-hidden="true" className="text-clay">
                          •
                        </span>
                        {tc(concept)}
                      </li>
                    ))}
                  </ul>
                </Card>
              )}

              {activeModule.steps?.length > 0 && (
                <Card className="h-full p-5">
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-ink">
                    <ListChecks className="h-4 w-4 text-sky" aria-hidden="true" />
                    {t('learn.steps')}
                  </h3>
                  <ol className="mt-3 space-y-2.5">
                    {activeModule.steps.map((step, i) => (
                      <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-ink-soft">
                        <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sky-soft text-[11px] font-semibold text-sky">
                          {i + 1}
                        </span>
                        {tc(step)}
                      </li>
                    ))}
                  </ol>
                </Card>
              )}
            </div>

            {/* Practical examples */}
            {activeModule.examples?.length > 0 && (
              <Card className="p-5">
                <h3 className="text-sm font-semibold text-ink">{t('learn.examples')}</h3>
                <ul className="mt-3 space-y-3">
                  {activeModule.examples.map((example, i) => (
                    <li
                      key={i}
                      className="rounded-lg border-l-2 border-primary/40 bg-cream px-4 py-3 text-sm leading-relaxed text-ink-soft"
                    >
                      {tc(example)}
                    </li>
                  ))}
                </ul>
              </Card>
            )}

            {/* Takeaways */}
            {activeModule.keyTakeaways?.length > 0 && (
              <Card className="border-moss/25 bg-moss-soft/40 p-5">
                <h3 className="text-sm font-semibold text-ink">{t('learn.takeaways')}</h3>
                <ul className="mt-3 space-y-2">
                  {activeModule.keyTakeaways.map((takeaway, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm leading-relaxed text-ink-soft">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-moss" aria-hidden="true" />
                      {tc(takeaway)}
                    </li>
                  ))}
                </ul>
              </Card>
            )}

            {complete.error && <ErrorState message={complete.error} />}

            {/* Actions */}
            <Card className="p-5">
              <div className="flex flex-wrap items-center gap-3">
                {isCreator ? (
                  isComplete ? (
                    <>
                      <Badge tone="success">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        {t('learn.moduleComplete')}
                      </Badge>
                      {activeIndex < data.modules.length - 1 && (
                        <Button variant="secondary" onClick={() => goToModule(activeIndex + 1)}>
                          {t('learn.nextModule')}
                        </Button>
                      )}
                    </>
                  ) : (
                    <>
                      <Button onClick={markComplete} loading={complete.pending}>
                        {t('learn.markComplete')}
                      </Button>
                      {activeIndex < data.modules.length - 1 && (
                        <Button variant="ghost" onClick={() => goToModule(activeIndex + 1)}>
                          {t('learn.nextModule')}
                        </Button>
                      )}
                    </>
                  )
                ) : (
                  <p className="text-sm text-ink-muted">
                    <Link href="/register" className="font-medium text-primary hover:underline">
                      {t('learn.saveProgress')}
                    </Link>{' '}
                    {t('learn.signInToSave')}
                  </p>
                )}
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
