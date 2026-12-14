# Architecture

## Shape

Two processes. The frontend renders and calls the API; the API owns the database, the secrets and
every rule.

```
Next.js (:3000) ──REST + JWT──► Express (:4000) ──Mongoose──► MongoDB
                                      │
                                      └── AI provider (server-side key)
```

**Why split rather than Next API routes:** the API is independently demonstrable (curl it in front
of judges), the AI key lives in a process the browser cannot reach, and the backend can be deployed
and scaled on its own later.

## Request lifecycle

```
helmet → CORS allowlist → JSON parse → cookies → rate limit
      → route → requireAuth → requireRole → zod validate
      → controller → Mongoose → { success: true, data }
                              ↘ throw ApiError → errorHandler → { success: false, error }
```

Every response has one of two shapes, so the client never has to guess.

## Authentication

- Passwords hashed with bcrypt (cost 10). The `passwordHash` field is `select: false`, so it is
  never returned by an ordinary query.
- On login the API issues a JWT and sets it as an httpOnly cookie **and** returns it in the body.
  The split-origin dev setup uses the bearer header; a same-domain production deployment can rely
  on the cookie alone.
- `requireAuth` verifies the token and then **loads the user fresh from MongoDB on every request**.
  The role comes from the database, never from the token payload or the client, so a stale or
  tampered token cannot escalate privileges.
- Login and registration have a tighter rate limit (30 per 15 minutes) than the rest of the API.
- Failed logins return one message whether or not the email exists, so the endpoint cannot be used
  to enumerate accounts.

## Data model

Eleven collections in `backend/src/models/`.

| Model | Holds | Notable |
|---|---|---|
| `User` | Identity, role, credentials | `comparePassword` and `hashPassword` live on the model so no caller can store plaintext |
| `CreatorProfile` | Skills, stats, portfolio, score | `followers` is stored but never read by scoring or matching |
| `Brand` | Company, industry, spend | |
| `Campaign` | Brief, budget, payment model, slots | Text index for search; stays `OPEN` until every slot is filled |
| `Application` | Proposal, status, submission | Unique compound index on `(campaignId, creatorId)` — one application each |
| `AffiliateLink` | Code, clicks, conversions, commission | Unique code; unique per `(creatorId, campaignId)` |
| `Transaction` | The money ledger | `simulated: true` on every row in this prototype |
| `LearningCourse` | Courses and lessons | |
| `CreatorProgress` | Lesson completion | Unique per `(creatorId, courseId)` |
| `ContentPerformance` | Per-piece metrics | Kept in step with the affiliate link |
| `Notification` | In-app messages | |

Every document carries `isDemo` so seeded records can be labelled in the UI and excluded from real
analytics later.

## The money path

The single most important transaction in the product is a brand approving delivered content
(`applicationController.approveContent`). One handler writes all of it:

1. Application → `CONTENT_APPROVED`, with the brand's rating
2. A `Transaction` for the creator payout (budget ÷ slots, minus the 10% platform fee)
3. A `Transaction` for the platform fee
4. Creator totals updated: earnings, rolling average rating, campaigns completed, on-time delivery
5. The work pushed onto her portfolio
6. Creator score recomputed
7. A `ContentPerformance` record created
8. The creator notified

Every write is real. Only settlement is simulated, and every row says so.

## Affiliate tracking

- `POST /api/creators/affiliate` mints a human-readable code (`PRIYA82`) — only for a campaign the
  creator was actually selected for, and only when the campaign pays commission.
- `GET /r/:code` is a public endpoint that increments the click counter, mirrors it onto the
  content performance record, and then 302-redirects with `?ref=` appended. **This is real
  tracking.**
- Conversions run through one function, `recordConversion`, shared by two callers:
  `POST /api/affiliate/webhook` (the production path a merchant would call, which needs signature
  verification before launch) and `POST /api/creators/affiliate/simulate` (a labelled demo control).
  There is exactly one implementation of "a sale happened."

## Matching

`services/matching.ts` scores a campaign against a creator out of 100:

- Skill overlap, up to 50 — the dominant signal
- Category familiarity, up to 20
- Difficulty fit, up to 20 — work one level above her scores 14 rather than 0, because the platform
  exists to help creators grow
- Goal alignment, up to 10 — someone whose stated goal is affiliate income sees commission
  campaigns first

It returns reasons alongside the score, which the UI shows in plain language. Follower count is not
an input.

## AI layer

```
controller → generate(request, fallbackBuilder)
           → AIProvider (Anthropic | OpenAI-compatible)
           → structured JSON, zod-validated
           ↘ on failure or missing key → labelled fallback
```

- One interface, `AIProvider`. Swapping providers is one file plus an env var.
- Anthropic uses `messages.parse()` with a zod output schema, so responses are typed, not
  string-parsed.
- Typed error handling: auth failures, rate limits and bad requests are distinguished and mapped to
  sensible user-facing messages.
- A 400 from the provider (bad user input) propagates as an error. Anything else falls back rather
  than breaking the page.
- Every response carries `fallback: boolean`, which the UI renders honestly.
- AI endpoints have their own rate limit (12/min) because they cost money per call.

## Uploads

`middleware/upload.ts` writes to local disk with a MIME allowlist and a 50 MB cap, and returns a
public URL. Controllers only ever see the URL, so moving to S3 or Cloudinary means replacing one
module.

## Frontend

- **App Router**, with route groups per role: `/creator/*`, `/brand/*`, `/admin/*`, each with a
  layout that enforces its role.
- **Client-side guards decide what to render, never what is permitted.** The API enforces every
  rule independently.
- **`useApi` / `useAction`** give every screen loading, empty, error and success states from one
  place, so no page can render a blank screen.
- **Design tokens before screens.** `tailwind.config.ts` defines the palette, type scale and shadows;
  `components/ui/index.tsx` holds the primitives. Screens compose those rather than inventing
  styles, which is what keeps it from looking like a generic dashboard.
- **Mobile is a layout, not a breakpoint.** Desktop gets a sidebar; mobile gets a five-item bottom
  tab bar, because creators shoot and upload from phones.

## Security posture

| Concern | Handling |
|---|---|
| Secrets | Server-side env only. Nothing sensitive is `NEXT_PUBLIC_*` |
| Passwords | bcrypt, `select: false`, never returned |
| Roles | Read from the database per request |
| Input | Zod on every body and query; Mongoose schema validation behind it |
| Rate limiting | Global, tighter on auth, tighter still on AI |
| Errors | Central handler; stack traces never leave the server in production |
| Uploads | MIME allowlist, size cap, generated filenames |
| CORS | Explicit origin allowlist with credentials |
| Headers | helmet |

## Known gaps

Honest list, for anyone picking this up:

- No automated tests. The money paths need integration coverage before a real payment provider.
- The affiliate webhook needs signature verification before it is exposed publicly.
- Uploads are unscanned and served straight from disk.
- No refresh-token rotation; a stolen JWT is valid for its full 7 days.
- Admin actions are not audit-logged.
- The moderation queue exists in the schema and the admin UI, but nothing feeds it.
