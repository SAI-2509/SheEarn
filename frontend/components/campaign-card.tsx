import Link from 'next/link';
import { Clock, MapPin, ShieldCheck, Users, ArrowRight } from 'lucide-react';
import { Badge, Card } from './ui';
import { inr, deadlineLabel, daysUntil, LABELS, cn } from '@/lib/utils';
import type { Campaign, BrandProfile } from '@/types';

function brandOf(campaign: Campaign): BrandProfile | null {
  return typeof campaign.brandId === 'object' ? (campaign.brandId as BrandProfile) : null;
}

export function CampaignCard({ campaign, href }: { campaign: Campaign; href?: string }) {
  const brand = brandOf(campaign);
  const days = daysUntil(campaign.deadline);
  const link = href ?? `/opportunities/${campaign._id}`;

  return (
    <Card className="flex h-full flex-col transition-shadow hover:shadow-lift">
      <div className="flex-1 p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <span
              aria-hidden="true"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-clay-soft text-sm font-semibold text-clay"
            >
              {(brand?.companyName ?? 'K').slice(0, 2).toUpperCase()}
            </span>
            <div className="min-w-0">
              <p className="flex items-center gap-1.5 truncate text-sm font-medium text-ink">
                {brand?.companyName ?? 'Brand'}
                {brand?.verified && (
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-moss" aria-label="Verified brand" />
                )}
              </p>
              <p className="truncate text-xs text-ink-muted">{campaign.category}</p>
            </div>
          </div>

          {campaign.match && (
            <Badge tone={campaign.match.score >= 75 ? 'success' : 'neutral'} className="shrink-0">
              {campaign.match.score}% match
            </Badge>
          )}
        </div>

        <h3 className="mt-3.5 font-display text-lg font-semibold leading-snug">
          <Link href={link} className="hover:text-primary">
            {campaign.title}
          </Link>
        </h3>

        {campaign.match?.reasons?.[0] && (
          <p className="mt-1.5 text-sm text-moss">{campaign.match.reasons[0]}</p>
        )}

        <div className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1">
          {campaign.budget > 0 ? (
            <>
              <span className="font-display text-xl font-semibold text-ink">{inr(campaign.budget)}</span>
              <span className="text-sm text-ink-muted">
                {campaign.slots > 1 ? `total, ${campaign.slots} creators` : 'fixed'}
              </span>
            </>
          ) : (
            <span className="font-display text-xl font-semibold text-ink">Commission only</span>
          )}
          {campaign.affiliateCommission > 0 && (
            <span className="text-sm font-medium text-moss">
              {campaign.budget > 0 ? '+ ' : ''}
              {campaign.affiliateCommission}% per sale
            </span>
          )}
        </div>

        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {campaign.beginnerFriendly && <Badge tone="success">Beginner friendly</Badge>}
          <Badge tone="outline">{LABELS.paymentType[campaign.paymentType]}</Badge>
          {campaign.requiredSkills.slice(0, 2).map((skill) => (
            <Badge key={skill} tone="neutral">
              {skill}
            </Badge>
          ))}
          {campaign.requiredSkills.length > 2 && (
            <Badge tone="neutral">+{campaign.requiredSkills.length - 2}</Badge>
          )}
        </div>
      </div>

      {/* The footer wraps as a whole rather than letting the meta text break
          mid-phrase, so "12 days left" never splits across two lines. */}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-line px-5 py-3.5">
        <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 text-sm text-ink-muted">
          <span
            className={cn(
              'flex items-center gap-1.5 whitespace-nowrap',
              days <= 3 && days >= 0 && 'font-medium text-clay'
            )}
          >
            <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
            {deadlineLabel(campaign.deadline)}
          </span>
          {campaign.remote && (
            <span className="hidden items-center gap-1.5 whitespace-nowrap xl:flex">
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              Remote
            </span>
          )}
          {campaign.applicationCount > 0 && (
            <span className="hidden items-center gap-1.5 whitespace-nowrap xl:flex">
              <Users className="h-4 w-4 shrink-0" aria-hidden="true" />
              {campaign.applicationCount}
            </span>
          )}
        </div>

        <Link
          href={link}
          className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-sm font-medium text-primary hover:underline"
        >
          View opportunity
          <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </Link>
      </div>
    </Card>
  );
}
