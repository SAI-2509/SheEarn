# SheEarn

**Turn your creativity into income.**
*You don't need to be an influencer. You need to be a creator.*

A creator entrepreneurship platform that helps women turn creative and digital skills into
income — through content work for brands, affiliate sales, performance campaigns and content
licensing.

Built as a working full-stack prototype: Next.js + Express + MongoDB, with real authentication,
real persistence, and a real AI integration behind the backend.

---

## Contents

- [The problem](#the-problem)
- [The solution](#the-solution)
- [Who it is for](#who-it-is-for)
- [Key features](#key-features)
- [Architecture](#architecture)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [MongoDB setup](#mongodb-setup)
- [AI setup](#ai-setup)
- [Demo accounts](#demo-accounts)
- [Demo script](#demo-script)
- [API reference](#api-reference)
- [Data model](#data-model)
- [What is real and what is simulated](#what-is-real-and-what-is-simulated)
- [Business model](#business-model)
- [Accessibility](#accessibility)
- [Project structure](#project-structure)
- [Future improvements](#future-improvements)

---

## The problem

Millions of women have creative and digital skills — editing, design, writing, photography — and
no clear route from *having a skill* to *earning from it*.

The platforms that exist assume you already have an audience. Influencer marketplaces rank people
by follower count, which locks out exactly the people who most need a first opportunity: students,
homemakers, women returning to work, women in tier-2 and tier-3 cities. Freelance marketplaces
assume you already know how to price, pitch and negotiate.

So the skill stays a hobby.

## The solution

SheEarn is not an influencer marketplace. It is a path:

```
WOMAN → SKILL → LEARNING → OPPORTUNITY → CONTENT → BRAND → CUSTOMER → SALE
     → CREATOR INCOME → PORTFOLIO → MORE OPPORTUNITIES
```

Three things make it different:

1. **Follower count is never used to rank or match anyone.** It is stored as context and
   deliberately excluded from both the matching algorithm (`backend/src/services/matching.ts`)
   and the creator score (`backend/src/services/creatorScore.ts`). What counts is skill overlap,
   content quality, reliability and sales driven.
2. **More than one way to earn.** Fixed content payments, affiliate commission, performance
   bonuses and content licensing — so a creator is not dependent on any single income type.
3. **The platform earns only when the creator earns.** No fees to join, to learn, or to apply.

## Who it is for

**Women creators** — college students, homemakers, freelancers, designers, video editors, writers,
photographers, women returning to work. Joining with 0 followers is a supported, first-class case;
two of the ten demo creators have exactly zero.

**Brands** — startups, D2C labels, small and local businesses that need content but cannot justify
an agency retainer.

---

## Key features

### For creators
- **Onboarding** — three questions (skills, experience, goal), then a personalised dashboard
- **Dashboard** — earnings, affiliate income, campaigns completed, sales generated, creator score
- **Opportunity discovery** — server-side filtering by category, skill, payment type, budget,
  deadline, beginner-friendly, remote, affiliate available, performance-based
- **Personal match score** — every opportunity is scored against the signed-in creator's profile,
  with the reasons shown in plain language
- **Apply and submit** — proposal, then file upload or content link, with "what happens next"
  spelled out at every step
- **Affiliate system** — a unique code per creator per campaign, a real click-tracking redirect,
  and a per-link earnings breakdown
- **Content performance** — views, clicks, conversions, revenue and earnings per piece, with charts
- **Portfolio** — a public, shareable page built automatically from completed work
- **Proof of Work** — creators add work done anywhere, with skills used, project and source links,
  screenshots, the outcome and a date; shown next to the campaign work the platform records itself
- **Profile photo** — available to creators, brands and admins through one shared
  `PUT /api/auth/profile` endpoint, uploaded via the same storage path as content submissions
- **Learn & grow** — six courses, each with 5-6 structured modules containing a short explanation,
  a detailed explanation, key concepts, practical examples, a step-by-step process, takeaways and a
  visual flow diagram. All course content is stored in MongoDB in English, Tamil and Hindi
- **AI coach** — earning plans, content ideas, and campaign recommendations

### For brands
- **Dashboard** — active campaigns, applications waiting, creators engaged, spend, content results
- **Campaign creation** — a full brief builder, with an AI assistant that drafts it from three fields
- **Application review** — each creator's proposal alongside their rating, delivery record, sales
  driven and creator score; shortlist, select, decline, and approve delivered content
- **Creator directory** — ranked by creator score, filterable by skill
- **Campaign performance** — views, sales and revenue attributed to the campaign

### For admins
- Platform totals, verification queue, campaign oversight, full transaction ledger

---

## Architecture

```
┌────────────────────┐         ┌─────────────────────┐        ┌──────────────┐
│  Next.js frontend  │  REST   │  Express API        │        │   MongoDB    │
│  localhost:3000    │ ──────► │  localhost:4000     │ ─────► │   (Atlas)    │
│                    │  JWT    │                     │Mongoose│              │
│  No secrets.       │         │  Auth, roles,       │        └──────────────┘
│  No DB access.     │         │  validation, AI     │
└────────────────────┘         └──────────┬──────────┘
                                          │  AI_API_KEY (server only)
                                          ▼
                                 ┌──────────────────┐
                                 │  Claude API      │
                                 │  (or any         │
                                 │  OpenAI-compat.) │
                                 └──────────────────┘
```

The frontend never touches MongoDB and never sees an API key. Roles are read from the database on
every authenticated request, never from the token payload or the client, so a tampered token cannot
escalate privileges.

## Tech stack

| Layer | Choice |
|---|---|
| Frontend | Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS |
| UI | Custom component library built on Radix primitives, `cva`, Lucide icons, Recharts |
| Backend | Node.js, Express 4, TypeScript |
| Database | MongoDB with Mongoose |
| Auth | bcrypt password hashing, JWT (bearer header + httpOnly cookie), role middleware |
| Validation | Zod on every request body and query |
| AI | Anthropic Claude via the official SDK, behind a provider interface |
| Security | helmet, CORS allowlist, rate limiting (global + per-route), central error handler |
| Languages | English, Tamil, Hindi via a small built-in i18n provider (no external i18n dependency) |

---

## Getting started

**Requirements:** Node.js 20+ and npm. MongoDB is optional to start — see below.

```bash
git clone <your-repo-url> SheEarn
cd SheEarn
npm run install:all
```

Create the backend environment file:

```bash
cp .env.example backend/.env
```

Then start both servers:

```bash
npm run dev
```

- Frontend: http://localhost:3000
- API: http://localhost:4000/api/health

Or run them separately:

```bash
npm run dev:backend
```

```bash
npm run dev:frontend
```

### Seeding

With a real `MONGODB_URI` set, seed the demo data explicitly:

```bash
npm run seed
```

Without a `MONGODB_URI`, the backend starts an **in-memory MongoDB** and seeds it automatically on
every boot, so the app is fully usable before you have a cluster. It prints a loud warning when it
does this — the data is wiped when the process stops.

---

## Environment variables

`backend/.env`:

```env
PORT=4000
NODE_ENV=development

# Blank in development = in-memory MongoDB. Required in production.
MONGODB_URI=

JWT_SECRET=use-a-long-random-string
JWT_EXPIRES_IN=7d

# anthropic | openai-compatible | mock
AI_PROVIDER=anthropic
AI_API_KEY=
AI_API_BASE_URL=https://api.anthropic.com
AI_MODEL=claude-opus-5

CLIENT_ORIGIN=http://localhost:3000
```

`frontend/.env.local`:

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:4000
```

Only `NEXT_PUBLIC_*` values reach the browser. **Never put `AI_API_KEY`, `JWT_SECRET` or
`MONGODB_URI` in the frontend environment.** `.env` files are gitignored; `.env.example` holds
placeholders only.

## MongoDB setup

1. Create a free M0 cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas).
2. Create a database user, and allow your IP under Network Access.
3. Copy the connection string into `MONGODB_URI` in `backend/.env`:
   `mongodb+srv://<user>:<password>@<cluster>.mongodb.net/sheearn?retryWrites=true&w=majority`
4. Run `npm run seed`.

## AI setup

1. Get a key from [console.anthropic.com](https://console.anthropic.com).
2. Put it in `AI_API_KEY` in `backend/.env`.
3. **Restart the API.** `tsx watch` only watches imported modules, so it does
   not see `.env`. Stop the backend and start it again after adding the key.
4. `GET /api/ai/status` should then report `configured: true` and the AI panels
   stop showing the "Sample guidance" notice.

If a key is present but the call fails (wrong key, no network, rate limit), the
app still answers with prepared guidance and labels it - it never fails silently
and never presents a fallback as model output.

**Without a key the app still works.** Every AI endpoint falls back to prepared, deterministic
guidance and returns `fallback: true`, which the UI renders as a clearly marked
*"Sample guidance — no AI key is configured"* notice. A sample answer is never presented as if a
model wrote it.

### Using a free provider instead

An Anthropic key needs credits on the account. Any **OpenAI-compatible** API works
just as well, and several have a free tier - the adapter is already built and
tested, so this is only an env change:

| Provider | `AI_API_BASE_URL` | Example `AI_MODEL` | Key from |
|---|---|---|---|
| Groq | `https://api.groq.com/openai/v1` | `llama-3.3-70b-versatile` | console.groq.com/keys |
| Google Gemini | `https://generativelanguage.googleapis.com/v1beta/openai` | `gemini-2.0-flash` | aistudio.google.com/apikey |
| OpenRouter | `https://openrouter.ai/api/v1` | `meta-llama/llama-3.3-70b-instruct:free` | openrouter.ai/keys |

```env
AI_PROVIDER=openai-compatible
AI_API_KEY=<your key>
AI_API_BASE_URL=https://api.groq.com/openai/v1
AI_MODEL=llama-3.3-70b-versatile
```

Then restart the API. Both adapters implement one interface
(`backend/src/services/ai/provider.ts`); no controller or UI changes are needed.

---

## Demo accounts

Password for every account: `demo1234`

| Role | Email | What it shows |
|---|---|---|
| Creator | `priya@sheearn.demo` | Established: earnings, affiliate income, portfolio, performance |
| Creator | `sneha@sheearn.demo` | Just starting: zero earnings, empty states, courses in progress |
| Creator | `fatima@sheearn.demo` | **Zero followers**, still earning — the differentiator, in one account |
| Brand | `hello@glowher.demo` | Live campaign with applications waiting for review |
| Admin | `admin@sheearn.demo` | Platform overview, verification queue, transaction ledger |

The login page lists these and fills the form in one click.

## Demo script

Full version in [`docs/DEMO_SCRIPT.md`](docs/DEMO_SCRIPT.md).

**Creator (5 min)** — sign in as Priya → dashboard (earnings, score breakdown, matched
opportunities) → open a matched opportunity → apply → submit content → generate an affiliate link →
click it to see the redirect count → simulate a sale → watch earnings and performance update →
open the public portfolio.

> *"This is how a woman moves from creativity to income."*

**Brand (4 min)** — sign in as GlowHer → dashboard → create a campaign, using the AI assistant to
draft the brief → open the serum campaign → review applications with real evidence → open a
creator's portfolio → select her → approve delivered content and watch the payout and platform fee
get written.

**AI (1 min)** — Creator → AI coach → *"I can edit videos and I have 3 hours a day"* → earning
paths, skills to learn, content ideas, next steps.

---

## API reference

All responses share one shape: `{ success: true, data }` or
`{ success: false, error: { code, message, details? } }`.

### Auth
```
POST   /api/auth/register
POST   /api/auth/login
POST   /api/auth/logout
GET    /api/auth/me
PUT    /api/auth/profile          name, location and photo - any signed-in role
```

### Campaigns (public discovery)
```
GET    /api/campaigns              filters, sorting, pagination, personal match score
GET    /api/campaigns/facets       filter options derived from live data
GET    /api/campaigns/:id
POST   /api/campaigns/:id/apply    CREATOR
```

### Creators
```
POST   /api/creators/onboarding
GET    /api/creators/profile
PUT    /api/creators/profile
GET    /api/creators/dashboard
GET    /api/creators/opportunities
GET    /api/creators/applications
GET    /api/creators/earnings
GET    /api/creators/performance
GET    /api/creators/portfolio
POST   /api/creators/portfolio        add a Proof of Work entry
PUT    /api/creators/portfolio/:itemId    edit a Proof of Work entry
DELETE /api/creators/portfolio/:itemId
GET    /api/creators/affiliate
POST   /api/creators/affiliate
POST   /api/creators/affiliate/simulate
GET    /api/creators/:id/portfolio    public
```

### Brands
```
GET    /api/brands/profile
PUT    /api/brands/profile
GET    /api/brands/dashboard
GET    /api/brands/campaigns
POST   /api/brands/campaigns
GET    /api/brands/campaigns/:id
PATCH  /api/brands/campaigns/:id/status
GET    /api/brands/applications
PATCH  /api/brands/applications/:id/review
POST   /api/brands/applications/:id/approve-content
GET    /api/brands/creators
```

### Applications, uploads, affiliate
```
GET    /api/applications/:id
POST   /api/applications/:id/submit
POST   /api/uploads
GET    /r/:code                    public affiliate redirect, counts the click
POST   /api/affiliate/webhook      merchant conversion webhook
```

### Learning, notifications, AI, admin
```
GET    /api/learning/courses
GET    /api/learning/courses/:idOrSlug
POST   /api/learning/courses/:id/complete-lesson
GET    /api/learning/progress

GET    /api/notifications
PATCH  /api/notifications/read-all
PATCH  /api/notifications/:id/read

GET    /api/ai/status
POST   /api/ai/creator-coach
POST   /api/ai/content-ideas
POST   /api/ai/campaign-match
POST   /api/ai/brand-assistant

GET    /api/admin/stats
GET    /api/admin/users
GET    /api/admin/campaigns
GET    /api/admin/transactions
PATCH  /api/admin/verify/:id
```

## Data model

Eleven Mongoose models in `backend/src/models/`:

`User` · `CreatorProfile` (portfolio items carry a `kind` of `CAMPAIGN` or `PROOF_OF_WORK`) · `Brand` ·
`Campaign` · `Application` · `AffiliateLink` ·
`Transaction` · `LearningCourse` · `CreatorProgress` · `ContentPerformance` · `Notification`

Every document carries `isDemo`; money records also carry `simulated`. See
[`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) for field-level detail and
[`docs/CREATOR_SCORE.md`](docs/CREATOR_SCORE.md) for how the score is computed.

---

## What is real and what is simulated

Being straight about this matters more than looking impressive.

| | Status |
|---|---|
| Authentication, hashing, sessions, roles | **Real** |
| MongoDB persistence for every action | **Real** |
| Campaign matching and creator score | **Real** — computed, documented, not hard-coded |
| File uploads | **Real** — stored on disk, swappable for object storage |
| Affiliate click tracking | **Real** — `/r/:code` counts every visit before redirecting |
| AI responses | **Real** when a key is set; a labelled fallback otherwise |
| Payouts and platform fees | **Recorded, not settled** — ledger rows are written by the app and flagged `simulated: true`. No payment provider is connected and no money moves. |
| Affiliate conversions | **Simulated** in the demo. `POST /api/affiliate/webhook` is the real integration point and shares one implementation with the simulator. |
| Views and engagement figures | **Seeded** demo data, labelled in the UI |
| All brands, creators, testimonials | **Fictional**, labelled throughout |

## Business model

**Creators earn from:** content payments · affiliate commissions · performance bonuses · content
licensing · repeat brand collaborations.

**SheEarn earns from:** a 10% commission on brand-funded content payments (paid by the brand) · a
share of platform-tracked affiliate sales · optional brand subscriptions · a share of licensing
deals · optional premium analytics.

Creators are never charged to join, learn, or apply. If a creator has not earned, SheEarn has not
earned. This is a deliberate constraint, not an oversight — a platform aimed at women taking a first
step must not make money from their hope.

## Languages

The interface ships in **English, Tamil (தமிழ்) and Hindi (हिन्दी)**. The selector sits in the header
on every page, and the choice is remembered in the browser.

- UI strings live in `frontend/lib/i18n/locales/{en,ta,hi}.ts`. English is the source of truth: the
  other two are typed against its key set, so a missing translation is a compile error rather than a
  blank label.
- **Course content is translated in the database, not in the UI.** Every learner-facing string on a
  course or module is stored as `{ en, ta, hi }` on the document, so a translation can be corrected
  without touching a component or duplicating a course.
- No i18n library was added — the provider is about 100 lines in `frontend/lib/i18n/index.tsx`.

## Accessibility

- Semantic landmarks, one `h1` per page, a skip link
- Every form control has a `<label>`; errors use `role="alert"` and are tied to their field
- Visible focus rings everywhere; full keyboard navigation
- Status is never conveyed by colour alone — always an icon or text as well
- 16px base font size, `prefers-reduced-motion` respected
- Charts have text equivalents beside them

## Project structure

```
sheearn/
├── frontend/
│   ├── app/            routes: landing, auth, onboarding, creator, brand, admin
│   ├── components/     UI primitives and shared feature components
│   ├── hooks/          useApi, useAction
│   ├── lib/            api client, auth context, formatting
│   └── types/
├── backend/
│   ├── src/
│   │   ├── config/     env, database connection
│   │   ├── models/     Mongoose schemas
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── middleware/ auth, validation, uploads, errors
│   │   ├── services/   creator score, matching, notifications, AI providers
│   │   ├── utils/
│   │   └── types/
│   └── uploads/
├── database/seed/      demo dataset and seeder
└── docs/
```

## Commands

| Command | What it does |
|---|---|
| `npm run install:all` | Install both workspaces |
| `npm run dev` | Run frontend and backend together |
| `npm run dev:backend` | API only |
| `npm run dev:frontend` | Frontend only |
| `npm run seed` | Seed MongoDB with demo data |
| `npm run build` | Production build of both |
| `npm --prefix backend run typecheck` | Type-check the API |
| `npm --prefix frontend run typecheck` | Type-check the frontend |

## Future improvements

- **Payments** — Razorpay or Stripe Connect for real payouts, with escrow held until content approval
- **Affiliate integrations** — Shopify and WooCommerce apps posting to the existing webhook
- **Verification** — document checks for creators and brands, replacing the manual admin toggle
- **Messaging** — direct creator-brand conversation, currently limited to application feedback
- **Regional languages** — Hindi first; the audience is largely not English-first
- **Mobile app** — the workflows are already phone-shaped; a React Native shell is the natural step
- **Content moderation** — the admin queue exists but has no reporting flow feeding it
- **Tests** — integration tests around the money paths before any real payment provider is added

---

Built for a 2026 women's entrepreneurship hackathon. All data shown is fictional demo data.
