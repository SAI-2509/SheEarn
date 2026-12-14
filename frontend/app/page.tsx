import Link from 'next/link';
import {
  ArrowRight,
  Compass,
  GraduationCap,
  Video,
  IndianRupee,
  TrendingUp,
  Check,
  Clock,
  MapPin,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { Button, Card, Badge } from '@/components/ui';

const journey = [
  {
    icon: Compass,
    title: 'Discover your skills',
    body: 'Tell us what you are good at. Editing, design, writing, photography, a good eye - it all counts.',
  },
  {
    icon: GraduationCap,
    title: 'Learn what you are missing',
    body: 'Short, practical courses on pricing, hooks, affiliate marketing and working with brands.',
  },
  {
    icon: Video,
    title: 'Find opportunities and create',
    body: 'Apply to real campaigns from real brands. Most are beginner friendly and all are remote.',
  },
  {
    icon: IndianRupee,
    title: 'Earn',
    body: 'Get paid for the content, earn commission on sales it drives, or both.',
  },
  {
    icon: TrendingUp,
    title: 'Build a portfolio and grow',
    body: 'Every finished project adds proof - ratings, sales, results - that gets you the next one.',
  },
];

const reasons = [
  {
    title: 'You do not need followers',
    body: 'Most work here is content brands post on their own channels. They bring the audience, you bring the craft.',
  },
  {
    title: 'Work from anywhere',
    body: 'Every opportunity is remote. Shoot at home, on your phone, at the hour that suits you.',
  },
  {
    title: 'More than one way to earn',
    body: 'Fixed payments, affiliate commission, performance bonuses and content licensing.',
  },
  {
    title: 'Judged on skill, not reach',
    body: 'Your creator score is built from content quality, reliability and results. Follower count is not part of it.',
  },
  {
    title: 'Beginner friendly by design',
    body: 'Opportunities are labelled by difficulty, and the ones for first-timers are marked clearly.',
  },
  {
    title: 'A portfolio that works for you',
    body: 'Finished projects become a shareable portfolio brands can actually evaluate.',
  },
];

export default function LandingPage() {
  return (
    <>
      <SiteHeader />

      <main id="main">
        {/* ------------------------------ Hero ------------------------------ */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-primary-soft blur-3xl"
          />
          <div className="container-page relative grid gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-24">
            <div>
              <Badge tone="primary" className="mb-5">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                For women turning skills into income
              </Badge>

              <h1 className="font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
                Turn your creativity
                <br />
                into income.
              </h1>

              <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">
                Learn digital skills, create for real brands, and earn through content, affiliate sales
                and performance-based opportunities.
              </p>

              <p className="mt-3 max-w-xl text-[15px] text-ink-muted">
                You don&apos;t need to be an influencer. You need to be a creator.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg">
                  <Link href="/register">
                    Start creating
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild variant="secondary" size="lg">
                  <Link href="/register?role=brand">I&apos;m a brand</Link>
                </Button>
              </div>

              <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t border-line pt-6">
                {[
                  ['Remote', 'Every opportunity'],
                  ['0 followers', 'Minimum to join'],
                  ['5 ways', 'To earn on SheEarn'],
                ].map(([value, label]) => (
                  <div key={label}>
                    <dt className="text-sm text-ink-muted">{label}</dt>
                    <dd className="font-display text-xl font-semibold text-ink">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* A real opportunity card, so the hero shows the product itself. */}
            <div className="relative">
              <Card className="rotate-1 p-5 shadow-lift transition-transform hover:rotate-0">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-lg bg-clay-soft font-semibold text-clay">
                      GH
                    </span>
                    <div>
                      <p className="flex items-center gap-1.5 text-sm font-medium text-ink">
                        GlowHer Skincare
                        <ShieldCheck className="h-3.5 w-3.5 text-moss" aria-label="Verified brand" />
                      </p>
                      <p className="text-xs text-ink-muted">Beauty &amp; Skincare</p>
                    </div>
                  </div>
                  <Badge tone="success">Beginner friendly</Badge>
                </div>

                <h2 className="mt-4 font-display text-xl font-semibold leading-snug">
                  30-second product reel for our vitamin C serum
                </h2>

                <div className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                  <span className="font-display text-2xl font-semibold text-ink">₹2,000</span>
                  <span className="text-sm text-ink-muted">fixed</span>
                  <span className="text-ink-muted" aria-hidden="true">
                    +
                  </span>
                  <span className="font-medium text-moss">8% commission on every sale</span>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {['Video Editing', 'Content Creation', 'Social Media'].map((skill) => (
                    <Badge key={skill} tone="outline">
                      {skill}
                    </Badge>
                  ))}
                </div>

                <div className="mt-4 flex items-center gap-4 border-t border-line pt-4 text-sm text-ink-muted">
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    12 days left
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    Remote
                  </span>
                </div>
              </Card>

              <p className="mt-4 text-center text-xs text-ink-muted">
                A sample opportunity from the demo data.
              </p>
            </div>
          </div>
        </section>

        {/* --------------------------- How it works -------------------------- */}
        <section id="how-it-works" className="scroll-mt-20 border-y border-line bg-white py-16 lg:py-20">
          <div className="container-page">
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">How it works</h2>
            <p className="mt-3 max-w-2xl text-ink-soft">
              One path, five steps. Most creators reach their first paid project within a few weeks.
            </p>

            <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {journey.map((step, index) => (
                <li key={step.title} className="relative rounded-xl border border-line bg-cream p-5">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary-soft text-primary-hover">
                    <step.icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-ink-muted">
                    Step {index + 1}
                  </p>
                  <h3 className="mt-1 text-base font-semibold leading-snug">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ------------------------- Why creators join ------------------------ */}
        <section className="py-16 lg:py-20">
          <div className="container-page">
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">Why creators choose SheEarn</h2>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {reasons.map((reason) => (
                <div key={reason.title} className="rounded-xl border border-line bg-white p-5 shadow-card">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-moss-soft text-moss">
                    <Check className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="mt-3.5 text-base font-semibold">{reason.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{reason.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --------------------------- Success story ------------------------- */}
        <section className="pb-16 lg:pb-20">
          <div className="container-page">
            <Card className="overflow-hidden">
              <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
                <div>
                  <Badge tone="warn" className="mb-4">
                    Sample story - fictional, from our demo data
                  </Badge>
                  <blockquote className="font-display text-xl leading-relaxed text-ink sm:text-2xl">
                    &ldquo;I started editing reels on a borrowed laptop while finishing my B.Com. My first
                    campaign paid ₹1,800. What changed things was the affiliate link - the same reel kept
                    earning after I posted it.&rdquo;
                  </blockquote>
                  <p className="mt-5 text-sm text-ink-muted">
                    Priya Sharma, video editor, Jaipur — demo creator account
                  </p>
                </div>

                <dl className="grid grid-cols-3 gap-6 rounded-xl border border-line bg-cream p-6 lg:w-72 lg:grid-cols-1 lg:gap-5">
                  {[
                    ['₹8,450', 'earned so far'],
                    ['₹42,500', 'in sales driven'],
                    ['3', 'campaigns completed'],
                  ].map(([value, label]) => (
                    <div key={label}>
                      <dd className="font-display text-2xl font-semibold text-ink">{value}</dd>
                      <dt className="text-sm text-ink-muted">{label}</dt>
                    </div>
                  ))}
                </dl>
              </div>
            </Card>
          </div>
        </section>

        {/* ----------------------------- For brands -------------------------- */}
        <section id="for-brands" className="scroll-mt-20 border-y border-line bg-white py-16 lg:py-20">
          <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <Badge tone="info" className="mb-4">
                For brands
              </Badge>
              <h2 className="font-display text-3xl font-semibold sm:text-4xl">
                Find creative talent without the agency overhead
              </h2>
              <p className="mt-4 text-ink-soft">
                Post what you need, receive applications from creators whose skills actually match, review
                their work, and pay for content that performs. No retainers, no minimum spend, no
                negotiating through a middle layer.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg">
                  <Link href="/register?role=brand">Post a campaign</Link>
                </Button>
                <Button asChild variant="secondary" size="lg">
                  <Link href="/login">Sign in as a brand</Link>
                </Button>
              </div>
            </div>

            <ul className="grid gap-4 sm:grid-cols-2">
              {[
                ['Write a brief in minutes', 'Or let the AI assistant draft it from your product and audience.'],
                ['See real evidence', 'Portfolios with ratings, delivery record and sales driven.'],
                ['Pay for outcomes', 'Fixed fees, affiliate commission, or performance-based.'],
                ['Own your content', 'Clear licensing terms agreed up front on every campaign.'],
              ].map(([title, body]) => (
                <li key={title} className="rounded-xl border border-line bg-cream p-5">
                  <h3 className="text-[15px] font-semibold">{title}</h3>
                  <p className="mt-1.5 text-sm text-ink-muted">{body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* --------------------------- Business model ------------------------ */}
        <section id="business-model" className="scroll-mt-20 py-16 lg:py-20">
          <div className="container-page">
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">How SheEarn makes money</h2>
            <p className="mt-3 max-w-2xl text-ink-soft">
              Creators never pay to join, to learn, or to apply. The platform earns when a creator earns.
            </p>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              <Card className="p-6">
                <h3 className="text-lg font-semibold">Creators earn through</h3>
                <ul className="mt-4 space-y-3">
                  {[
                    ['Content payments', 'A fixed fee for content a brand commissions.'],
                    ['Affiliate commissions', 'A percentage of every sale their content drives.'],
                    ['Performance bonuses', 'Extra payment when content beats its targets.'],
                    ['Content licensing', 'Selling usage rights to footage they already own.'],
                    ['Brand collaborations', 'Longer-term, repeat work with brands they have delivered for.'],
                  ].map(([title, body]) => (
                    <li key={title} className="flex gap-3">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-moss" aria-hidden="true" />
                      <span className="text-sm">
                        <span className="font-medium text-ink">{title}.</span>{' '}
                        <span className="text-ink-muted">{body}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-semibold">SheEarn earns through</h3>
                <ul className="mt-4 space-y-3">
                  {[
                    ['Campaign commission', '10% on brand-funded content payments, paid by the brand.'],
                    ['Affiliate transaction fee', 'A small share of platform-tracked affiliate sales.'],
                    ['Brand subscriptions', 'Optional plans for brands running campaigns continuously.'],
                    ['Licensing fee', 'A share of content licensing deals arranged on the platform.'],
                    ['Premium tools', 'Optional advanced analytics for established creators and brands.'],
                  ].map(([title, body]) => (
                    <li key={title} className="flex gap-3">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-sky" aria-hidden="true" />
                      <span className="text-sm">
                        <span className="font-medium text-ink">{title}.</span>{' '}
                        <span className="text-ink-muted">{body}</span>
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 rounded-lg bg-cream p-3 text-sm text-ink-muted">
                  We deliberately do not charge beginners for access, applications or learning. If a
                  creator has not earned, we have not earned.
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* -------------------------------- CTA ------------------------------ */}
        <section className="pb-20">
          <div className="container-page">
            <div className="rounded-2xl bg-ink px-6 py-12 text-center sm:px-12">
              <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
                Your creativity has value.
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-white/70">
                Join as a creator and find your first opportunity today. It takes about two minutes.
              </p>
              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                <Button asChild size="lg" className="bg-white text-ink hover:bg-cream">
                  <Link href="/register">Start creating</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="secondary"
                  className="border-white/25 bg-transparent text-white hover:border-white/40 hover:bg-white/10"
                >
                  <Link href="/opportunities">Browse opportunities first</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
