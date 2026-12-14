'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { ArrowLeft, ArrowRight, Check, Compass, GraduationCap, Video, IndianRupee, TrendingUp } from 'lucide-react';
import { Logo } from '@/components/logo';
import { Button, Card, ErrorState, Progress } from '@/components/ui';
import { useAuth } from '@/lib/auth';
import { useAction } from '@/hooks/useApi';
import { api } from '@/lib/api';
import { cn } from '@/lib/utils';

const SKILLS = [
  'Video Editing',
  'Graphic Design',
  'Photography',
  'Writing',
  'Social Media',
  'Marketing',
  'Illustration',
  'Animation',
  'Voiceover',
  'Content Creation',
  'Other',
];

const EXPERIENCE = [
  ['JUST_STARTING', "I'm just starting", 'I have not done paid creative work yet.'],
  ['BEGINNER', 'Beginner', 'A few projects, still finding my feet.'],
  ['INTERMEDIATE', 'Intermediate', 'I work with clients regularly.'],
  ['EXPERIENCED', 'Experienced', 'This is what I do professionally.'],
] as const;

const GOALS = [
  ['FIRST_INCOME', 'Earn my first income'],
  ['BUILD_PORTFOLIO', 'Build a portfolio'],
  ['LEARN_MARKETING', 'Learn digital marketing'],
  ['WORK_WITH_BRANDS', 'Work with brands'],
  ['BUILD_BUSINESS', 'Build a business'],
  ['AFFILIATE_EARNINGS', 'Earn through affiliate marketing'],
] as const;

const JOURNEY = [
  { icon: Compass, label: 'Discover' },
  { icon: GraduationCap, label: 'Learn' },
  { icon: Video, label: 'Create' },
  { icon: IndianRupee, label: 'Earn' },
  { icon: TrendingUp, label: 'Grow' },
];

export default function OnboardingPage() {
  const { user, loading, refresh } = useAuth();
  const router = useRouter();

  const [step, setStep] = React.useState(0);
  const [skills, setSkills] = React.useState<string[]>([]);
  const [experienceLevel, setExperienceLevel] = React.useState<string>('');
  const [goal, setGoal] = React.useState<string>('');

  const action = useAction((body: { skills: string[]; experienceLevel: string; goal: string }) =>
    api('/api/creators/onboarding', { method: 'POST', body })
  );

  React.useEffect(() => {
    if (loading) return;
    if (!user) router.replace('/login?next=/onboarding');
    else if (user.role !== 'CREATOR') router.replace('/');
  }, [user, loading, router]);

  function toggleSkill(skill: string) {
    setSkills((current) =>
      current.includes(skill) ? current.filter((s) => s !== skill) : [...current, skill]
    );
  }

  async function finish() {
    const result = await action.run({ skills, experienceLevel, goal });
    if (result) {
      await refresh();
      toast.success('Your profile is ready');
      router.replace('/creator/dashboard');
    }
  }

  const steps = [
    { title: 'What are you good at?', subtitle: 'Pick everything that applies. You can change this later.' },
    { title: 'How would you describe your experience?', subtitle: 'There is no wrong answer here.' },
    { title: 'What do you want to achieve?', subtitle: 'We will use this to choose what to show you first.' },
  ];

  const canContinue = [skills.length > 0, !!experienceLevel, !!goal][step];

  if (loading || !user) {
    return (
      <div className="grid min-h-dvh place-items-center text-ink-muted">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-dvh">
      <header className="border-b border-line bg-white">
        <div className="container-page flex h-16 items-center">
          <Logo href="/creator/dashboard" />
        </div>
      </header>

      <main id="main" className="container-page max-w-2xl py-10 sm:py-14">
        <div className="mb-8">
          <div className="flex items-center justify-between text-sm text-ink-muted">
            <span>
              Step {step + 1} of {steps.length}
            </span>
            <span>{Math.round(((step + 1) / steps.length) * 100)}% complete</span>
          </div>
          <Progress
            value={((step + 1) / steps.length) * 100}
            className="mt-2"
            label="Onboarding progress"
          />
        </div>

        <h1 className="font-display text-3xl font-semibold">{steps[step].title}</h1>
        <p className="mt-2 text-ink-soft">{steps[step].subtitle}</p>

        {action.error && <ErrorState message={action.error} className="mt-6" />}

        <div className="mt-8">
          {step === 0 && (
            <fieldset>
              <legend className="sr-only">Your skills</legend>
              <div className="flex flex-wrap gap-2.5">
                {SKILLS.map((skill) => {
                  const selected = skills.includes(skill);
                  return (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => toggleSkill(skill)}
                      aria-pressed={selected}
                      className={cn(
                        'inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-[15px] transition-colors',
                        selected
                          ? 'border-primary bg-primary text-white'
                          : 'border-line bg-white text-ink-soft hover:border-ink-muted/50'
                      )}
                    >
                      {selected && <Check className="h-4 w-4" aria-hidden="true" />}
                      {skill}
                    </button>
                  );
                })}
              </div>
              <p className="mt-4 text-sm text-ink-muted" aria-live="polite">
                {skills.length === 0
                  ? 'Pick at least one to continue.'
                  : `${skills.length} selected`}
              </p>
            </fieldset>
          )}

          {step === 1 && (
            <fieldset className="space-y-3">
              <legend className="sr-only">Your experience level</legend>
              {EXPERIENCE.map(([value, title, body]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setExperienceLevel(value)}
                  aria-pressed={experienceLevel === value}
                  className={cn(
                    'flex w-full items-center justify-between gap-4 rounded-xl border p-4 text-left transition-colors',
                    experienceLevel === value
                      ? 'border-primary bg-primary-soft'
                      : 'border-line bg-white hover:border-ink-muted/40'
                  )}
                >
                  <span>
                    <span className="block font-medium text-ink">{title}</span>
                    <span className="block text-sm text-ink-muted">{body}</span>
                  </span>
                  {experienceLevel === value && (
                    <Check className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  )}
                </button>
              ))}
            </fieldset>
          )}

          {step === 2 && (
            <fieldset className="grid gap-3 sm:grid-cols-2">
              <legend className="sr-only">Your goal</legend>
              {GOALS.map(([value, title]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setGoal(value)}
                  aria-pressed={goal === value}
                  className={cn(
                    'flex items-center justify-between gap-3 rounded-xl border p-4 text-left transition-colors',
                    goal === value
                      ? 'border-primary bg-primary-soft'
                      : 'border-line bg-white hover:border-ink-muted/40'
                  )}
                >
                  <span className="font-medium text-ink">{title}</span>
                  {goal === value && <Check className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />}
                </button>
              ))}
            </fieldset>
          )}
        </div>

        <div className="mt-10 flex items-center justify-between gap-3">
          <Button
            variant="ghost"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back
          </Button>

          {step < steps.length - 1 ? (
            <Button size="lg" onClick={() => setStep((s) => s + 1)} disabled={!canContinue}>
              Continue
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          ) : (
            <Button size="lg" onClick={finish} disabled={!canContinue} loading={action.pending}>
              See my opportunities
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          )}
        </div>

        {/* The journey, shown from the first screen so the destination is clear. */}
        <Card className="mt-12 p-5">
          <h2 className="text-sm font-semibold text-ink">Your creator journey</h2>
          <ol className="mt-4 flex items-center justify-between gap-1">
            {JOURNEY.map((item, index) => (
              <li key={item.label} className="flex flex-1 items-center gap-1">
                <span className="flex flex-col items-center gap-1.5">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-cream text-ink-muted">
                    <item.icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-xs text-ink-muted">{item.label}</span>
                </span>
                {index < JOURNEY.length - 1 && (
                  <span className="mb-5 h-px flex-1 bg-line" aria-hidden="true" />
                )}
              </li>
            ))}
          </ol>
        </Card>
      </main>
    </div>
  );
}
