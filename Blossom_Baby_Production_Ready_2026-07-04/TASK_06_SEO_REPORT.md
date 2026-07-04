# TASK 06 — International SEO Foundation Report

## Executive summary

Blossom Baby now has a centralized international SEO system for EN, UA, RU,
PL, DE, and ES. The system generates localized runtime metadata, initial
build-time crawler HTML, canonical URLs, reciprocal hreflang, social previews,
structured data, localized sitemap entries, robots rules, article foundations,
image-performance hooks, Search Console configuration, analytics adapters, and
Core Web Vitals reporting interfaces.

No visual layout, section, typography, color, animation, image, Leia, or content
hierarchy was redesigned.

## International SEO readiness score

**92 / 100 — technically launch-ready after production configuration and
content verification.**

The remaining points depend on external production inputs: confirmed public
domain, hosting behavior, Search Console verification, approved social assets,
real analytics configuration and consent, native-language review, measured
field performance, and verification of existing product claims.

## SEO architecture map

```text
Localized route
  ↓
TranslationProvider
  ↓
SEOManager
  ├─ routeSeo.ts
  │    ├─ localized title
  │    ├─ localized description
  │    ├─ keywords
  │    ├─ robots directive
  │    ├─ social image
  │    └─ breadcrumb model
  ├─ canonical + hreflang
  ├─ Open Graph + Twitter metadata
  ├─ localized JSON-LD
  └─ analytics event interface

Build
  ├─ normalize protected brand names
  ├─ generate sitemap.xml
  ├─ generate robots.txt
  ├─ Vite production build
  └─ generate localized crawler HTML shells
```

## 1. SEO routes audited

Audited and configured:

- Homepage
- Healthcare
- Community
- Knowledge Center
- Advertisers
- Investors
- Contact
- Blog
- Press
- Careers
- Privacy
- Terms
- Cookies
- GDPR
- Healthcare Disclaimer
- Advertising Policy
- Future knowledge and blog article routes
- Localized 404 handling

The six current language families produce 96 build-time localized HTML route
shells. Sitemap inclusion is intentionally limited to the 14 currently public,
requested indexable route families, producing 84 localized URLs.

## 2. Meta system status

Implemented for every routed page:

- Localized meta title
- Localized meta description
- Localized keywords
- Robots directive
- Language metadata
- Canonical URL
- Open Graph type
- Open Graph site name
- Open Graph locale
- Open Graph title
- Open Graph description
- Open Graph URL
- Open Graph image and alt text
- Twitter large-image card
- Twitter title
- Twitter description
- Twitter image and alt text

Metadata exists in both:

1. Initial build-time HTML for crawlers and social platforms
2. Runtime React navigation for client-side route changes

The configured build-domain default is `https://blossombaby.com`. Confirm
ownership and set `SITE_URL` and `VITE_SITE_URL` to the final production origin
before deployment.

## 3. Hreflang status

Implemented reciprocal hreflang for:

| Route locale | Hreflang |
| --- | --- |
| EN | `en` |
| UA | `uk` |
| RU | `ru` |
| PL | `pl` |
| DE | `de` |
| ES | `es` |

`x-default` points to English. Ukrainian correctly uses the ISO language code
`uk` while preserving the approved `/ua` URL structure.

Future expansion remains configuration-driven for FR, IT, PT, RO, TR, AR, JA,
KO, and ZH.

## 4. Schema status

Implemented JSON-LD builders and route integration for:

- Organization
- WebSite
- WebPage
- BreadcrumbList
- FAQPage
- ContactPage
- MedicalOrganization for the healthcare network
- Article
- Future Event
- Future Review

Homepage FAQ schema contains the same localized questions and answers that are
visible on the page.

Google stopped showing FAQ rich results on May 7, 2026, and removed the
corresponding documentation on June 15, 2026. The project keeps valid
`FAQPage` structured data for semantic interoperability and future consumers,
but it should not be marketed as currently producing a Google FAQ rich result.

Existing FAQ claims, certifications, audience numbers, market metrics, medical
review statements, and commercial statements must be verified before public
indexing. This task preserved the approved content rather than rewriting it.

## 5. Sitemap status

Generated:

```text
public/sitemap.xml
```

Current output:

- 84 absolute localized URLs
- Reciprocal hreflang entries
- `x-default`
- Last-modified dates
- Homepage
- Healthcare
- Community
- Knowledge Center
- Advertisers
- Investors
- Contact
- Six legal pages
- Blog landing page

Future article routes are read from `scripts/seo-content.json` and are
automatically included when content records are added.

## 6. Robots status

Generated:

```text
public/robots.txt
```

It:

- Allows public crawling
- References the XML sitemap
- Blocks root and localized admin routes
- Blocks root and localized internal routes
- Blocks root and localized dashboards
- Blocks root and localized account routes
- Blocks API routes

## Blog and Knowledge SEO foundation

Created support for:

- Articles
- Categories
- Tags
- Authors
- Publish and modified dates
- Reading time
- Related articles
- Localized metadata
- Article schema
- Open Graph
- Knowledge and blog article routes
- Sitemap registration

No fictional articles were created.

## Breadcrumb status

Every indexed page generates localized `BreadcrumbList` structured data.
Article models support:

```text
Home > Knowledge > Category > Article
```

No visible breadcrumb row was added, preserving the approved layout.

## Image SEO and performance foundation

Implemented:

- Existing localized alt text preservation
- Decorative-image semantics
- Explicit intrinsic dimensions for primary local images
- Hero image preload
- Hero `fetchpriority="high"`
- Eager LCP image loading
- Lazy loading below the fold
- Async image decoding
- Responsive image component architecture
- WebP source support
- AVIF source support
- Image titles and descriptions

Current PNG assets remain between approximately 1.8 MB and 2.4 MB because the
task prohibited replacing images. Creating visually identical WebP and AVIF
derivatives is the largest remaining performance opportunity.

## Performance SEO

Added:

- LCP monitoring foundation
- CLS monitoring foundation
- INP monitoring foundation
- Legacy FID monitoring foundation
- Image LCP priority
- Lazy loading and async decoding
- Intrinsic dimensions for primary local assets
- Lazy-loaded locale bundles already present in the project

INP is the current responsiveness Core Web Vital; FID is retained only as a
legacy compatibility measurement because the brief requested it.

## Social sharing

Open Graph and Twitter metadata support previews for:

- Facebook
- LinkedIn
- Twitter/X
- Telegram
- WhatsApp
- Other Open Graph consumers

Instagram does not provide a standard link-preview crawler comparable to the
other listed platforms, but the same share metadata and image architecture is
prepared.

## Google Search Console readiness

Prepared:

- `VITE_GOOGLE_SITE_VERIFICATION` runtime slot
- Static verification meta slot
- Sitemap at `/sitemap.xml`
- Canonicals
- Hreflang
- Index/noindex directives
- Crawlable initial HTML metadata
- Localized sitemap coverage

The real verification token and property registration remain external tasks.

## Google Analytics readiness

Prepared a consent-neutral adapter for:

- Organic page views
- Country dimension
- Language dimension
- Path and referrer
- Conversion type

No Google Analytics script was activated because analytics consent and a real
measurement ID are not yet available. The adapter can be registered after the
consent interface is implemented.

## Generated files and principal changes

```text
public/sitemap.xml
public/robots.txt
scripts/generate-seo.mjs
scripts/prerender-seo.mjs
scripts/seo-content.json
scripts/add-task06-seo-content.mjs
scripts/normalize-brand.mjs
src/seo/SEOManager.tsx
src/seo/config.ts
src/seo/routeSeo.ts
src/seo/schema.ts
src/seo/types.ts
src/seo/contentRegistry.ts
src/seo/analytics.ts
src/seo/googleAnalytics.ts
src/seo/webVitals.ts
src/seo/SeoImage.tsx
src/seo/README.md
src/content/faqData.ts
src/pages/ArticlePage.tsx
```

Also updated route integration, localization catalogs, initial HTML metadata,
FAQ data sharing, selected image loading attributes, and the production build
pipeline.

## Verification

- TypeScript typecheck passed.
- ESLint passed without warnings.
- Production build passed.
- 96 localized HTML SEO shells generated.
- 84 localized sitemap entries generated.
- Six catalogs aligned at 1,020 keys each.
- Representative routes returned HTTP 200.
- Raw non-JavaScript responses contained localized metadata, canonicals,
  hreflang, and JSON-LD.
- Homepage rendered FAQ schema.
- Healthcare rendered MedicalOrganization schema.
- Unknown routes rendered `noindex,nofollow`.
- Protected `Blossom Baby` and `Leia` naming was normalized.

## 7. Performance recommendations

1. Produce visually identical WebP and AVIF derivatives for the three large PNG
   assets.
2. Create a dedicated 1200×630 approved social-sharing image.
3. Self-host and subset production fonts if licensing permits.
4. Run Lighthouse and PageSpeed Insights against the deployed CDN, not the
   local preview server.
5. Collect real-user LCP, CLS, and INP data after consent and analytics setup.
6. Configure long-lived immutable caching for hashed assets and optimized
   caching for images.
7. Validate CDN compression, HTTP/2 or HTTP/3, and edge geography.
8. Review remote Pexels dependencies and consider approved locally optimized
   copies in a future asset phase.

## 8. Remaining SEO tasks before production launch

- Confirm the final production domain.
- Set `SITE_URL` and `VITE_SITE_URL`.
- Confirm hosting serves generated nested `index.html` files.
- Configure true HTTP 404 responses at the host or edge.
- Add the Search Console verification token.
- Register and submit `/sitemap.xml`.
- Replace the temporary social image with an approved 1200×630 asset.
- Validate all schemas with production URLs.
- Complete native-speaker metadata review.
- Verify all existing product, certification, medical, audience, revenue, and
  growth claims before indexing.
- Add real article content and author profiles.
- Add production organization identity and approved social profile URLs.
- Connect analytics only after consent architecture is active.
- Measure and improve deployed Core Web Vitals.
- Monitor indexing, international targeting, coverage, and canonical selection
  in Search Console.

## Primary technical references

- [Google localized versions and hreflang](https://developers.google.com/search/docs/specialty/international/localized-versions)
- [Google canonical guidance](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- [Google sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [Google structured data documentation](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data)
- [Google FAQ structured data documentation](https://developers.google.com/search/docs/appearance/structured-data/faqpage)
- [Google image SEO guidance](https://developers.google.com/search/docs/appearance/google-images)
- [Web.dev Core Web Vitals](https://web.dev/articles/vitals)
