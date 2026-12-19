# Product

<!-- impeccable:product-schema 1 -->

Scope: the knowtly.app marketing site (`www.knowtly.app`), which lives in `knowtly/landing`. The product app (`app.knowtly.app`) is the separate `knowtly/app` project and keeps its own product record.

**This marketing site follows the updated reviews and local SEO brief.** The app and its spec are separate and are not changed by marketing work. Earlier product facts live in the Milestone 1 spec: [`knowtly/app/ref/features/milestone-1-local-mvp.md`](../../../app/ref/features/milestone-1-local-mvp.md). That covers the market, core loop, pricing, plans and entitlements, and the non-negotiable rules (no review gating, no incentives, never asking for Yelp reviews, consent, confidentiality guardrails, human approval for negatives). For the updated marketing agent names, responsibilities and release scope below, the latest user brief takes precedence over the earlier spec. This file records only what is specific to the marketing site.

## Platform

web

## Users

- **Primary: the owner-operator** of a US local business with 1–10 locations. Auto repair and body shops come first, then home services and specialized legal. On this site they are deciding whether Knowtly is worth trying, usually between jobs and often on a phone.
- **Secondary: office or front-desk staff** who may handle reviews day to day and pass the site to the owner.
- **Secondary: AI assistants and search engines** that read and quote the site (`/llms.txt`, FAQ answers, structured data) when owners ask about reputation tools.
- **Contact-only: clinics and healthcare businesses.** They can't sign up or join early access until the Clinics track exists. They are routed to a contact form tagged `niche=clinics`.

## Product Purpose

The site explains Knowtly and turns interested owners into leads. The product app is not live yet, so right now the site collects **early-access signups** and **free reputation-audit requests**. Success means qualified owners in the first niches leave their details. Once signup opens, the same site sends them to the app's signup instead.

## Positioning

"Agentic reputation management and local SEO for local businesses." "Agentic" is the category Knowtly intends to own, and on this site it is always explained in plain words: AI agents that do the work, not just alert you. The honest contrast is that other tools give owners a dashboard and alerts, while Knowtly's agents do the work and the owner approves. Owners buy outcomes, not jargon, so the term is used sparingly, at most once or twice per page.

## Operating Context

- Owners judge Knowtly by everyday reputation work: getting reviews after a job, answering bad reviews, and showing up in Google Maps across the areas they serve.
- Niche realities the site's copy must respect:
  - Auto and body shops: comebacks, and insurance-claim disputes where the insurer, not the shop, controls the estimate and supplement approvals.
  - Home services: service-area businesses with no storefront, and visibility that changes from one neighborhood to the next.
  - Legal: confidentiality. ABA Formal Opinion 496 bars revealing client information when responding to online reviews.
- The niches are a marketing layer only; the product itself is generic.

## Capabilities and Constraints

- **Agents on the site:** features are presented as Remy, your Reviews agent; Milo, your Local SEO agent; and Arya, your Audit agent. Pair a name with its job in card headings, agent page titles and the first mention on a page. After introduction, use the name alone. The homepage subhead and Act step use the specified short names; the specified button labels are "See Remy", "See Milo" and "See Arya". `content/agents.ts` holds the release scope. Review requests use WhatsApp or email; US SMS and Yelp monitoring with one-tap posting are coming soon. Weekly Maps tracking belongs to the Local SEO role. Profile edits, posts, negative replies and private complaint responses need owner approval. Positive replies post automatically in the approved voice.
- **Content files:** all copy lives in `content/`. Prices live only in `content/pricing.ts` and must match the spec.
- **Price lock:** early customers keep the price they signed up at as features are added. The site does not state future price amounts.
- **Regional marketing prices:** USD keeps progressive location tiers; INR uses flat per-location monthly and annual prices from `content/pricing.ts`. This is display logic only and never changes app billing. On the homepage and pricing page, the proxy selects static INR variants using URL override, then the visitor's currency cookie, then the Vercel country header (India selects INR; the default is USD). Currency switches update immediately and remember the choice for one year in a marketing-host cookie. Both pages publish USD and India-eligible INR offers with their public canonical URLs.
- **Pre-launch switch:** while `SIGNUP_ENABLED=false`, nothing may imply the product is live: no "join thousands" lines and no login link. Turning it on sends primary calls to action to the app's signup and shows "Log in".
- **Free audit:** fulfilled manually within 2 business days for now. It may be automated later at the same URL.
- **Legal pages and company details:** Privacy and Terms contain the existing entity and policy details. Preserve the existing entity details; do not invent new ones.

## Brand Commitments

- Name: Knowtly. The site is `www.knowtly.app`; the apex domain redirects there. Contact: `support@knowtly.app`.
- Visual identity: follow `public/assets/Brand-Kit.png` and the supplied `logoX1024.png`. Use self-hosted Inter throughout, primary purple `#7C3AED`, deep purple `#5B3DF6`, lavender `#E9E3FF`, surface `#F6F5FF` and ink `#0F0B1F`. Supporting neutrals are purple-tinted. The original logo is used in the wordmark, favicon and social images.
- Never publish the founder's personal name. The agent names above are product names. The voice is "the Knowtly team", and the About page is about the brand, with no founder story.
- Voice: US English, short sentences, concrete outcomes, plain words. No hype words such as "revolutionize", "supercharge" or "unlock".

## Evidence on Hand

- There are no customers, testimonials, logos, review counts, case studies or results yet. **Never fabricate any of them.** `content/social-proof.ts` is an empty slot for real, permission-granted entries only.
- Verifiable outside references used in copy: ABA Formal Opinion 496, Google's review policies, and the FTC Consumer Review Rule (16 CFR 465).
- `public/images/` holds illustrative scene photos of a repair bay, a home-services van and a legal office. They are not customers.
- Competitor comparisons need a source URL, a last-verified date and a `verified` flag for every fact. Unverified comparisons stay `noindex`.

## Product Principles

1. **Honest before persuasive.** No fake proof, no implying the product is live before it is, and no unverified competitor claims.
2. **The owner stays in control.** Every description of an agent says what waits for the owner's approval.
3. **Describe the product exactly as the spec defines it.** No review gating, incentives or Yelp review asks in any copy. Keep first-release and coming-soon capabilities distinct and consistent with the updated brief.
4. **Outcomes over jargon.** Lead with what changes for the business, and explain "agentic" plainly wherever it appears.
5. **Niche truth, generic product.** Copy speaks each niche's real situations; features stay the same across niches.

## Accessibility & Inclusion

WCAG 2.1 AA: semantic HTML, full keyboard navigation, visible focus states and labelled form fields. Many owners read on phones between jobs, so the mobile experience matters as much as desktop.
