# Blossom Baby Website

Public pre-launch website for the Blossom Baby family ecosystem. Built with React, TypeScript and Vite, with localized routes, static SEO shells and local media fallbacks.

## Current release package

- 26 localized route families with automatic fallback and RTL support.
- Family Early Access, Advertiser Waitlist and role-based Contact flows prepared for CRM/API delivery.
- Commercial presentations for advertisers, healthcare partners and investors.
- Canonical Leia media controlled by `src/content/mediaRegistry.ts`.
- Honest Preview/Coming Soon states for media or integrations that are not live.

## Local setup

```bash
npm install
npm run dev
```

Create `.env.local` from `.env.example` when local configuration is required. Real credentials must never use a `VITE_` prefix.

Before production, set the final `VITE_SITE_URL`, contact email, launch date and approved feature flags. CRM, analytics and Leia endpoints may remain empty for a static pre-launch deployment; do not enable their production flags until the corresponding services and consent handling are verified.

## Production and QA

```bash
npm run lint
npm run typecheck
npm run build
npm run qa:audit
npm run preview
```

`npm run build` writes the deployable site to `dist/` and generates localized canonical, hreflang, robots, sitemap and HTML SEO shells. With no domain variables it safely falls back to `https://blossombaby.com`.

## Vercel deployment

1. Import the repository into Vercel.
2. Use `npm run build` as the build command and `dist` as the output directory.
3. Add the production variables documented in `.env.example`.
4. Set `VITE_SITE_URL` to the final HTTPS origin. `SITE_URL` may be set to the same value for explicit build-time configuration.
5. Deploy a preview first and complete `PUBLICATION_CHECKLIST.md` before connecting the domain.

The existing `vercel.json` provides deep-route rewrites, immutable asset caching and baseline security headers.

## Netlify deployment

Use `npm run build` and publish `dist`. Configure the same environment variables and verify localized deep links on the deploy preview before DNS cutover.

## Do not publish without confirmation

- Final domain, company identity and public contact email.
- Qualified review of Privacy, Terms, Cookies, healthcare disclaimer and advertising policy.
- Approved CRM/form destination and consent handling before enabling production forms.
- Approved analytics configuration before using production mode.
- Official social URLs and licensed, consent-cleared production media.
- Canonical Leia identity approval for every new image, poster or social creative.
- Real CRM delivery tests for locale, country, source, UTM and consent fields.
