'use client';

import Link from 'next/link';
import { Clock, Layers, CheckCircle2 } from 'lucide-react';
import { Badge, Card, CardSkeleton, ErrorState, Progress } from '@/components/ui';
import { useApi } from '@/hooks/useApi';
import { useI18n, type LocalizedText } from '@/lib/i18n';

interface CourseSummary {
  _id: string;
  slug: string;
  title: LocalizedText;
  description: LocalizedText;
  category: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  durationMinutes: number;
  modules: { _id: string }[];
  progress?: { progressPercentage: number; completedLessons: string[] };
}

export function LearnBrowser({ hrefBase }: { hrefBase: string }) {
  const { data, loading, error, reload } = useApi<CourseSummary[]>('/api/learning/courses');
  const { t, tc } = useI18n();

  if (loading) {
    return (
      <div className="grid items-stretch gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <CardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (error || !data) {
    return <ErrorState message={error ?? t('state.error.generic')} onRetry={reload} />;
  }

  return (
    <div className="grid items-stretch gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {data.map((course) => {
        const progress = course.progress?.progressPercentage ?? 0;
        const complete = progress === 100;

        return (
          <Card key={course._id} className="flex h-full flex-col transition-shadow hover:shadow-lift">
            <div className="flex-1 p-5">
              <div className="flex items-start justify-between gap-3">
                <Badge tone={course.difficulty === 'Beginner' ? 'success' : 'info'}>
                  {course.difficulty}
                </Badge>
                {complete && (
                  <Badge tone="success">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {t('learn.finished')}
                  </Badge>
                )}
              </div>

              <h3 className="mt-3 font-display text-lg font-semibold leading-snug">
                <Link href={`${hrefBase}/${course.slug}`} className="hover:text-primary">
                  {tc(course.title)}
                </Link>
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{tc(course.description)}</p>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-ink-muted">
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  {t('learn.minutes', { count: course.durationMinutes })}
                </span>
                <span className="flex items-center gap-1.5">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                  {t('learn.modules', { count: course.modules.length })}
                </span>
              </div>
            </div>

            <div className="border-t border-line px-5 py-4">
              {progress > 0 ? (
                <>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-ink-muted">
                      {complete ? t('learn.completed') : t('learn.inProgress')}
                    </span>
                    <span className="font-medium text-ink">{progress}%</span>
                  </div>
                  <Progress
                    value={progress}
                    tone={complete ? 'moss' : 'primary'}
                    className="mt-2"
                    label={tc(course.title)}
                  />
                </>
              ) : (
                <Link
                  href={`${hrefBase}/${course.slug}`}
                  className="text-sm font-medium text-primary hover:underline"
                >
                  {t('learn.start')}
                </Link>
              )}
            </div>
          </Card>
        );
      })}
    </div>
  );
}
