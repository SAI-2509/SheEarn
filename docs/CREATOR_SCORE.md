# The creator score

A single number from 0 to 100, shown to the creator with its full breakdown and to any brand
evaluating her.

Implementation: [`backend/src/services/creatorScore.ts`](../backend/src/services/creatorScore.ts)

## What goes into it

| Component | Weight | Measures | Why |
|---|---:|---|---|
| Content quality | 30 | Average rating brands gave her work | The strongest signal of whether the next brand will be happy |
| Reliability | 20 | On-time deliveries ÷ campaigns completed | Brands rehire on dependability more than on brilliance |
| Experience | 20 | Campaigns completed, saturating at 10 | Rewards a track record without permanently penalising newcomers |
| Sales impact | 20 | Attributed sales, saturating at ₹1,00,000 | Ties the score to the outcome brands actually pay for |
| Profile & learning | 10 | Profile completeness plus finished courses | The one component a creator can move on day one |

## What is deliberately excluded

**Follower count.** It is stored on the profile as context and never read by the scoring function.

This is the product's central claim, so it is enforced in code rather than in copy. A creator with
200 followers who delivers well-rated, converting content outranks one with 50,000 who does not.
The same principle governs campaign matching in
[`matching.ts`](../backend/src/services/matching.ts), which also never reads the field.

Also excluded: account age, application volume, and response speed — none of which measure whether
someone can do the work.

## The newcomer problem

A score that starts at zero would make the platform useless for its primary user: a woman with no
track record. Three choices soften that:

1. **Unrated creators get 40% of the quality weight, not 0%.** Absence of evidence is not evidence
   of poor work.
2. **Creators with no completed campaigns get 50% of the reliability weight.** They have not been
   late, because they have not been asked yet.
3. **Profile & learning is fully earnable from day one.** Writing a real bio, listing skills, adding
   one portfolio piece and finishing three courses is worth the full 10 points to someone who has
   never been hired.

A serious beginner who has completed the courses and filled in her profile lands around 30–40, not
0 — enough to be a credible applicant on a beginner-friendly campaign.

## Saturation, not linearity

Experience saturates at 10 campaigns and sales impact at ₹1,00,000. Past those points, more does
not keep raising the score.

Without saturation the leaderboard would be permanently owned by whoever joined first, and the
platform would stop being useful to everyone else — the exact dynamic that makes follower-count
ranking so exclusionary in the first place.

## Where it is recomputed

- Onboarding, profile updates, and portfolio changes
- When a brand approves delivered content (rating, campaign count, on-time delivery all change)
- When a lesson completion finishes a course
- During seeding, so demo scores are computed rather than invented

## Shown, not hidden

The breakdown is always visible — on the dashboard, the profile settings page, and the public
portfolio. A creator can see exactly which component is costing her points and what would move it.
A brand can see what the number is made of instead of trusting an opaque rating.

A score you cannot interrogate is a score you cannot act on.
