# Blossom Baby Admin Platform

## Routes

The protected client is mounted at `/admin/*`. Available destinations are: dashboard, pages, articles, FAQ, Leia Stories, Knowledge Center, Press Center, Investor Materials, Advertiser Materials, Legal, Media Library, Videos, Screenshots, Translations, SEO, Leads, Advertisers, Investors, Healthcare, Contact Requests, Analytics, Notifications, Users, Roles, Settings, Feature Flags, Form Builder, Global Search, Backups, Activity Log and System Health.

The public locale routes remain in their existing layout. Admin requests use `VITE_ADMIN_API_URL` (or `VITE_API_ORIGIN`) and the existing `/api/v1` backend.

## Access and sessions

Authentication uses `POST /api/v1/auth/login`. The access token is stored in session storage, expires according to the signed JWT, and is sent as a Bearer token. All mutations remain protected by Nest JWT, role and permission guards. Supported UI roles are Super Admin, Administrator, Content Manager, Marketing Manager, Editor and Viewer; backend aliases remain compatible. Server audit logging is authoritative.

## CMS schema

CMS documents use type, slug, locale, title, rich text/Markdown, lifecycle status, scheduling, SEO/OG/schema fields, version and actor metadata. Lifecycle: `DRAFT → REVIEW → PUBLISHED → ARCHIVED`. Existing Prisma entities cover pages, articles, FAQ, video, podcast, media, taxonomy and SEO. Admin create/update endpoints live under `/api/v1/cms/admin/*`; public endpoints expose only published material.

## CRM schema

Lead types cover family, advertiser, investor, healthcare and contact. Records contain identity/contact fields, country, language, source/UTM, status, tags, assignment, notes and activity history. Pipeline: New, Contacted, Qualified, Negotiation, Accepted/Converted, Rejected, Archived. `/api/v1/crm` and `/api/v1/forms` provide guarded list/detail/update activity flows.

## Media schema

Media assets support image, video, PDF, presentation and document metadata, folder/tag concepts, thumbnail, storage key, provider, version contract and restore/history contract. Uploads are prepared through `/api/v1/files/admin/uploads`; metadata is maintained through `/api/v1/cms/admin/media`. Actual binary transformations remain the storage/CDN worker’s responsibility.

## Translation and SEO

Translation management uses `/api/v1/translations/:locale` and permission-guarded upsert. The existing 26-language registry remains authoritative. SEO metadata is attached to CMS pages/articles/video/podcast and includes title, description, canonical, keywords, Open Graph and structured data.

## Analytics and notifications

Analytics reads verified first-party/BI sources and existing provider-ready event architecture; no metric is synthesized. Notifications use the authenticated notification center and support read state. Publishing, registration, business lead and system events are represented by typed contracts.

## Backup and release

Backups are requested through `/api/v1/admin/backups`; database, configuration and media implementations are server-controlled and audited. Expanded content/leads/translation/settings package types are represented in the admin contract for provider implementation. Restore must remain a privileged, separately confirmed server operation. Release transitions use Draft, Review, Published and Archived.

## Environment

Frontend: `VITE_ADMIN_API_URL`, `VITE_API_ORIGIN`. Backend: database/Redis/JWT/encryption/storage/email variables already documented in `apps/api/config/.env.production.example`; admin operation additionally relies on `CORS_ORIGINS`, `TRUST_PROXY`, `CRM_SECRET`, `WEBHOOK_SECRET`, `RECAPTCHA_*`, `APP_VERSION`, `COMMIT_SHA` and `RELEASE_ID`.

No seeded admin account or demonstration business data is created. The first Super Administrator must be provisioned through the controlled production identity procedure.

RC2 provides `npm --prefix apps/api run admin:create-super`. It refuses to operate unless `CONFIRM_SUPER_ADMIN_BOOTSTRAP=CREATE`, a valid `SUPER_ADMIN_EMAIL`, and a password of at least 16 characters are supplied. Roles/permissions must be seeded first. Creation, verification, role assignment and the mandatory permission/MFA/password-rotation steps are audit-visible.

CMS hardening endpoints under `/api/v1/cms/admin` provide versioned revisions/autosave, revision history, ten-minute editor locks, lock release and an administrator-only scheduled-publishing runner.

RC3 recognizes both canonical (`administrator`, `super-administrator`) and legacy (`admin`, `super_admin`) role names consistently in protected operational modules and rate-limit policy. CMS revision writes now accept only supported entity types, UUID entity identifiers and bounded locale values. The Admin Legal preview uses the existing `/api/v1/legal/privacy?locale=en` endpoint; mutations remain controlled by the dedicated legal API and RBAC.
