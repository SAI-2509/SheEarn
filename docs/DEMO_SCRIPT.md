# Demo script

A ten-minute walkthrough for judges. Every number on screen comes from MongoDB — nothing is
hard-coded in the UI.

**Before you start**

```bash
npm run dev
```

Wait for `SheEarn API running at http://localhost:4000`, then open http://localhost:3000.
Password for every demo account: `demo1234`.

---

## 0. The pitch (30 seconds)

> Millions of women have creative skills and no route to income from them. Existing platforms rank
> people by follower count, which locks out exactly the people who need a first opportunity.
>
> SheEarn is not an influencer marketplace. It is a path from skill to income: learn, find real brand
> work, create, earn, build a portfolio, get the next one. Follower count is never used to rank or
> match anyone — and I can show you that in the code.

Land on the home page. Point at the hero, then at **"0 followers — minimum to join."**

---

## Part 1 — The creator (5 minutes)

**Sign in** → `priya@sheearn.demo` (one click on the demo account card).

### 1. Dashboard
- The journey strip: Discover → Learn → Create → Earn → Grow.
- Four numbers: ₹8,450 earned, ₹3,200 of it from affiliate sales, 3 campaigns completed,
  ₹42,500 in sales driven for brands.
- **Creator score, 73/100, broken down.** Content quality, reliability, experience, sales impact,
  profile and learning.

> *"Notice what is not in this score. Followers. She has 4,800 — it earns her nothing here."*

### 2. Recommended opportunities
Each card carries a match percentage and a plain-language reason: *"Matches your Video Editing and
Content Creation skills."*

### 3. Find opportunities → filters
Turn on **Beginner friendly** and **Pays commission**. The list narrows server-side.

> *"Filters that matter to someone deciding whether she can actually do this."*

### 4. Open an opportunity
The full brief: what the brand wants, deliverables, skills, deadline, licensing terms, and how it
pays — ₹2,000 fixed plus 8% commission on every sale.

### 5. Apply
Write a short proposal, send it. Note the **"What happens next"** strip — Submit → Brand review →
Approved → Deliver → Earn. Nothing about this process is left mysterious.

*(Hand over to the brand demo here if you are running both, then come back for step 6.)*

### 6. Submit content
**My applications** → an approved one → **Submit your content**. Upload a file or paste a link. It
is designed to work from a phone, because that is where the content is made.

### 7. Generate an affiliate link
**Affiliate links** → pick a campaign → generate. You get a real code: `PRIYA82`.

Copy the link and **open it in a new tab.** It genuinely redirects — and the click counter goes up.

> *"That click was counted by our API before the redirect. That part is not a mock."*

Press **Simulate a sale (demo)** — labelled as a demo control, because in production this event
arrives from the merchant's webhook. Commission is calculated and written to the ledger.

### 8. Earnings and performance
**Earnings** — the chart, the breakdown by income type, the full ledger. Point at the honest
disclosure: payouts are recorded but simulated.

**Content performance** — per piece: views, clicks, conversions, revenue, and what she earned.

> *"This is the difference between a platform that tells her she got 12,000 views and one that tells
> her she made ₹2,240."*

### 9. Portfolio
**My portfolio** — completed work, brand feedback with ratings, sales driven, creator score. It has
a public URL she can send to any brand without them signing in.

> **"This is how a woman moves from creativity to income."**

---

## Part 2 — The brand (4 minutes)

**Sign out → sign in** as `hello@glowher.demo`.

### 1. Dashboard
Active campaigns, applications waiting, creators engaged, spend — and what the content actually
produced: views, clicks, sales, revenue.

### 2. Create a campaign
**Create campaign.** Fill in only three fields — product, audience, objective — then press
**"Draft it for me."**

The AI assistant returns a full brief, deliverables, the creator skills to ask for, campaign ideas
and realistic budget guidance. Press **Use this draft** — it fills the form, and the brand edits it
before publishing.

> *"The API key for that lives in the backend environment. It is never in the browser — you can
> check the network tab."*

*(If no key is configured, the response is clearly marked "Sample guidance" — point that out. We
label it rather than pretending.)*

### 3. Review applications
Open the vitamin C serum campaign. Six applications, filterable by status.

For each creator: their proposal, their rating, campaigns completed, **on-time delivery rate**,
sales driven, and their creator score.

> *"Look at Ritu — 74/100, 5 campaigns, ₹64,000 in sales driven, 2,100 followers. And Nisha, with
> 150 followers, sits right there next to her. The brand decides on evidence, not reach."*

### 4. Open a creator portfolio
**View portfolio** opens the same public page the creator shares.

### 5. Select a creator, then approve the content
Press **Select this creator** — the creator is notified and can now submit.

On a submitted application, rate the work and press **Approve content and pay**. In one transaction
the app writes the creator payout, the 10% platform fee, updates her totals and rating, adds the
work to her portfolio, and creates a performance record.

> *"That is the moment the business model actually happens."*

---

## Part 3 — Proof it is real (1 minute)

Pick whichever lands best with the room:

**The admin view** — sign in as `admin@sheearn.demo`: total users, creators, brands, active campaigns,
platform revenue, creator earnings paid, verification queue, full transaction ledger.

**The API** — open http://localhost:4000/api/campaigns in a browser tab. Real JSON, real filters.

**The database** — if you have MongoDB Compass connected to Atlas, show the documents changing as
you click.

**The code** — `backend/src/services/matching.ts`, and read the comment out loud:

> *"Follower count is not an input. What counts is whether she has the skills, whether the
> difficulty matches where she is today, and whether the category is one she already works in."*

---

## If something goes wrong

| Problem | Fix |
|---|---|
| "We could not reach the server" | The API is not running. `npm run dev:backend` |
| Empty dashboards | Re-seed: `npm run seed`, or restart the backend if using the in-memory database |
| AI says "Sample guidance" | No `AI_API_KEY` in `backend/.env`. Working as designed — it is labelled, not broken |
| Port 3000 in use | `npm --prefix frontend run dev -- -p 3001` and update `CLIENT_ORIGIN` in `backend/.env` |

## The closing line

> SheEarn is not about advertising. It is about women, digital skills, opportunity and income.
>
> *"I have a skill" → "I found an opportunity" → "I created something" → "I earned from it" →
> "Now I have a portfolio" → "Now I can grow it into a business."*
>
> **Your creativity has value.**
