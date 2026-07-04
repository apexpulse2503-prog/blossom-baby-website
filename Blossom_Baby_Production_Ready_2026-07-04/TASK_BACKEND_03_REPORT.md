# TASK_BACKEND_03 — Advertising Platform, CMS & Media Management

Implementation date: 2026-06-25

## Result

The existing NestJS identity and CRM backend now includes centralized advertising, campaign delivery, media management, CMS publishing, knowledge content, SEO metadata and content analytics foundations.

The approved website design, pages, routes, Leia identity, localization and existing content were preserved. No frontend section was removed or redesigned.

## 1. Advertising modules created

- `AdvertisingModule`
- `CampaignsModule`
- `PlacementsModule`
- `CreativesModule`

Capabilities:

- Advertiser entities linked to CRM business accounts
- Campaign creation, detail, updates and lifecycle statuses
- Budget and currency storage
- Schedule, priority and targeting
- Countries, languages, pages, devices, categories and content-type targeting
- Placement inventory
- Creative-to-placement assignment
- Campaign metric aggregation
- Public ad selection API
- Advertiser dashboard foundation
- Reports, invoices and support workflow preparation

Supported advertising types:

- Premium Banner
- Native Ad
- Sponsored Content
- Healthcare Ad
- Video Ad
- AI Smart Ad
- Emotional Ad
- Interactive Ad
- Marketplace Recommendation

Seeded placements:

- Homepage Hero
- Homepage Sections
- Knowledge Center
- Healthcare
- Community
- Leia Pages
- Videos
- Articles
- Footer
- Future Mobile App

Public ad delivery filters active campaigns by schedule, placement, country, language and device. Returned creatives include a required sponsored disclosure.

## 2. CMS modules created

- `CmsModule`
- `ArticlesModule`
- `VideosModule`
- `PodcastModule`
- `KnowledgeModule`
- `CategoriesModule`
- `TagsModule`
- `SeoModule`

CMS supports:

- Articles
- Videos
- Podcast episodes
- Knowledge categories
- Tags
- Pages with ordered JSON section structures
- FAQs
- SEO metadata
- Draft, review, scheduled, published and archived states
- Authors
- Featured content
- Related articles
- Sponsored article disclosure fields
- Publishing and scheduling timestamps
- Category/tag relationships

Knowledge categories seeded:

- Pregnancy
- Baby
- Motherhood
- Healthcare
- Family
- Community
- Leia
- Technology
- AI

## 3. Media modules created

- `MediaModule`
- `FilesModule`

Media supports:

- Images
- Videos
- Audio
- Documents
- PDF
- Future medical documents

Stored metadata includes name, slug, MIME type, size, URL, thumbnail, alt text, title, description, provider, storage key and arbitrary metadata.

Upload preparation supports adapter contracts for:

- Local storage
- S3-compatible storage
- Cloudflare R2
- Future CDN delivery

The upload-preparation endpoint supplies a short-lived upload contract, expected MIME type, byte limit, checksum requirement and malware-scan requirement. Actual binary transfer and cloud credentials remain intentionally provider-specific for Pass 4.

## 4. Database tables created

Advertising:

- `advertisers`
- `campaigns`
- `placements`
- `creatives`
- `creative_placements`
- `campaign_metrics`

CMS and media:

- `media_assets`
- `categories`
- `tags`
- `seo_metadata`
- `articles`
- `videos`
- `podcast_episodes`
- `cms_pages`
- `faq_items`
- `article_categories`
- `article_tags`
- `video_categories`
- `video_tags`
- `podcast_categories`
- `podcast_tags`
- `content_metrics`

Migration:

`apps/api/prisma/migrations/202606250003_advertising_cms_media/migration.sql`

Indexes cover slug, content status, campaign type, publication time, advertiser, category, tag, creation time, campaign schedule and analytics lookup fields.

## 5. API endpoints created

### Public

- `GET /api/v1/articles`
- `GET /api/v1/articles/:slug`
- `GET /api/v1/videos`
- `GET /api/v1/videos/:slug`
- `GET /api/v1/podcasts`
- `GET /api/v1/podcasts/:slug`
- `GET /api/v1/categories`
- `GET /api/v1/knowledge`
- `GET /api/v1/faqs`
- `GET /api/v1/ads`
- `POST /api/v1/analytics/content`

Public content only returns published items whose publication time has arrived.

### Advertising administration

- `GET /api/v1/ads/admin/advertisers`
- `GET /api/v1/ads/admin/campaigns`
- `POST /api/v1/ads/admin/campaigns`
- `GET /api/v1/ads/admin/campaigns/:id`
- `PATCH /api/v1/ads/admin/campaigns/:id`
- `GET /api/v1/ads/admin/placements`
- `POST /api/v1/ads/admin/placements`
- `POST /api/v1/ads/admin/creatives`
- `GET /api/v1/ads/advertiser/dashboard`

### CMS administration

- `GET /api/v1/cms/admin/articles`
- `POST /api/v1/cms/admin/articles`
- `PATCH /api/v1/cms/admin/articles/:id`
- `POST /api/v1/cms/admin/videos`
- `PATCH /api/v1/cms/admin/videos/:id`
- `POST /api/v1/cms/admin/podcasts`
- `PATCH /api/v1/cms/admin/podcasts/:id`
- `POST /api/v1/cms/admin/categories`
- `GET|POST /api/v1/cms/admin/tags`
- `GET|POST /api/v1/cms/admin/media`
- `GET|POST /api/v1/cms/admin/pages`
- `GET|POST /api/v1/cms/admin/faqs`
- `POST /api/v1/files/admin/uploads`

## 6. Role permissions

New roles:

- Content Manager
- Editor
- Advertising Manager
- Marketing Manager

New permission groups:

- Content read/create/update/publish/delete
- Media management
- Advertising read/create/update/approve/report

Administrators and Super Administrators inherit all CMS and advertising permissions. Advertiser accounts can access their own dashboard foundation.

## 7. SEO and analytics

Each article, video, podcast episode and CMS page can store:

- Meta title
- Meta description
- Keywords
- Canonical URL
- Open Graph metadata
- Structured data preparation

Analytics events support:

- Article views
- Video views
- Podcast plays
- Ad impressions
- Ad clicks
- Country, language and device dimensions

Campaign metrics store impressions, clicks, conversions and spend. Advertiser dashboard responses calculate CTR.

## 8. Frontend and mobile preparation

`src/media/repository.ts` now includes an HTTP media repository that uses `VITE_API_ORIGIN` and the versioned public content endpoints. The local repository remains available when no backend is configured.

This adds integration capability without changing current page layouts or approved visual behavior.

The REST contracts are client-neutral and ready for future iOS/Android applications.

## 9. Swagger status

Nest Swagger automatically includes:

- Campaign, placement, creative and targeting DTOs
- CMS article, video, podcast, taxonomy, page, FAQ and media DTOs
- File-upload preparation contracts
- Authentication requirements and public/admin route separation
- Validation constraints and enums

Development/staging documentation remains available at `/docs` and `/docs/openapi.json`.

## 10. Test status

Passed:

- Prisma formatting and schema validation
- Prisma client generation
- Backend TypeScript
- Backend ESLint
- Backend production build
- 11 unit test suites
- 16 unit tests
- Health e2e test
- Complete frontend typecheck, lint, build and QA audit

New tests cover:

- Campaign creation
- Placement creation
- Media upload preparation
- Article creation with SEO/categories/tags
- Video creation
- Category and tag creation
- Media records
- CMS role permissions

This workstation still has no Docker/PostgreSQL/Redis runtime, so migration execution against a live database remains a staging step.

## Remaining tasks for Backend Pass 4

1. Apply all three Prisma migrations to staging PostgreSQL.
2. Add real PostgreSQL integration tests for publishing and campaign delivery.
3. Implement actual S3/R2 multipart upload, signed download and CDN adapters.
4. Add image/video/audio optimization workers and malware scanning.
5. Add advertiser billing, invoices, payment providers and downloadable reports.
6. Add campaign frequency caps, pacing, budget reservation and fraud detection.
7. Add ad review, healthcare compliance review and brand-safety workflows.
8. Add Redis caching for public content and ad delivery.
9. Add CMS revision history, approvals, preview tokens and rollback.
10. Add localized content variants and translation workflow.
11. Add YouTube ingestion, streaming preparation and podcast RSS feeds.
12. Add scheduled publishing and campaign activation workers.
13. Connect the live frontend media pages to CMS content after editorial approval.
14. Add admin CMS and advertiser dashboard user interfaces.
15. Add aggregated analytics jobs, retention controls and privacy-safe reporting.
