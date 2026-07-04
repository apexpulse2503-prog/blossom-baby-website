# SEO Audit

Date: 2026-07-03

## Implemented layers

- Static metadata in `index.html`.
- Runtime metadata through `src/seo/SEOManager.tsx`.
- Per-route metadata through `src/seo/routeSeo.ts`.
- Build-time localized HTML shells through `scripts/prerender-seo.mjs`.
- Sitemap and robots generation through `scripts/generate-seo.mjs`.

Each public route supports title, description, keywords, robots, canonical, OpenGraph, Twitter cards and localized hreflang links including `x-default`.

Structured data includes Organization, WebSite, WebPage, BreadcrumbList, FAQPage, Article, ContactPage, healthcare/medical page and SoftwareApplication where applicable.

## Generated inventory

- 24 base public routes.
- 15 articles exposed under both Knowledge and Blog.
- 26 locales.
- 1,404 sitemap URLs.
- 1,406 generated HTML files reported by QA, including shell files.

`robots.txt` allows public content, points to the production sitemap and excludes admin, dashboard, internal, account and API paths.

## Result

Homepage metadata resolves independently from Advertisers metadata. Canonical and hreflang paths follow the actual localized route. Admin routes are absent from the sitemap and blocked by robots rules.
