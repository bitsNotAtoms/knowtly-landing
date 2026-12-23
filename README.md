# Knowtly marketing site

Phase 1 marketing site for `www.knowtly.app`. The product app (`app.knowtly.app`) is a separate project in `knowtly/app` and is not part of this project. Product scope and rules come from `knowtly/app/ref/features/milestone-1-local-mvp.md`; `PRODUCT.md` records what is specific to this site.

## Run locally

1. Copy `.env.example` to `.env.local`, use `fake` provider modes, and set `RATE_LIMIT_HMAC_SECRET` to any random value (`openssl rand -hex 32`). Without `SUPABASE_URL` and `SUPABASE_SECRET_KEY`, local form submissions go to a fake lead store that logs them to the console and saves nothing. To save leads locally, add credentials from a local (`supabase start`, needs Docker) or development Supabase project. Vercel deployments always require Supabase.
2. Run `pnpm install`.
3. Run `pnpm dev`.

The free audit form posts to `/api/audit`, which calls the audit service (`knowtly/business-audit` on Railway) with `AUDIT_API_URL` and `AUDIT_API_KEY`. Neither may start with `NEXT_PUBLIC_`. Without them, local requests go to a fake that only logs. On Vercel, a missing or broken service still saves the lead and tells the team to run the audit by hand.

Outreach links can carry the business, so the visitor only types an email: `/tools/reputation-audit?maps=<encoded Google Maps link>&name=<business>&ref=<message>`.

Useful checks:

```sh
pnpm lint
pnpm typecheck
pnpm test
pnpm build
supabase test db
```

Use `pnpm exec supabase migration new <name>` to create future migrations. Supabase CLI v3 targets the local database by default. Use `--remote --yes` only in approved unattended deployment jobs.

## Content and design

Edit marketing copy only in `src/content/`. The site's visual tokens live in `src/ui/tokens.css` and `src/ui/tokens.ts`. `knowtly/app` has its own UI spec (`knowtly/app/ref/ui/ui-milestone.md`) and does not share them. Images for the Phase 1 site live in `public/images/`.

`SIGNUP_ENABLED=false` keeps primary calls to action on the early-access form. Set it to `true` to send all primary calls to action to `NEXT_PUBLIC_APP_URL/signup` and show the header login link.

## Deploy

Create a Vercel project with the repository root as its root directory. Set every value from `.env.example` in Vercel, including the server-only Supabase secret key (`sb_secret_…`, from Project Settings → API Keys; the legacy `service_role` key is deprecated) and rate-limit HMAC secret. Use `fake` email and analytics modes in local development and CI; set them to `live` only in production after configuring Resend and PostHog.

Set `www.knowtly.app` as Vercel's primary domain. Add the apex domain to the same project and configure Vercel's permanent redirect to `https://www.knowtly.app`. Point the Cloudflare records to the targets Vercel displays for the project. Add Resend's exact SPF, DKIM, and return-path records after verifying `knowtly.app`. Do not create an `app` record yet because `app.knowtly.app` is reserved for the product.

## Legal TODOs

Privacy and Terms are deliberately draft pages. Obtain legal review, entity details, address, retention policy, user-rights procedure, terms, disclaimers, and governing-law language before launch.
