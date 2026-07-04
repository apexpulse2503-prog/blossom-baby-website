# Blossom Baby API

NestJS/PostgreSQL/Prisma/Redis backend core for the Blossom Baby website and future mobile applications.

## Local start

1. Copy `.env.example` to `.env`.
2. Start PostgreSQL and Redis with `docker compose up postgres redis`.
3. Run `npm run prisma:migrate:deploy`.
4. Run `npm run prisma:seed`.
5. Run `npm run start:dev`.

Endpoints:

- API: `http://localhost:3000/api/v1`
- Health: `http://localhost:3000/health`
- Swagger: `http://localhost:3000/docs`

## Business API

Public form ingestion:

- `POST /api/v1/forms/early-access`
- `POST /api/v1/forms/newsletter`
- `POST /api/v1/forms/contact`
- `POST /api/v1/forms/healthcare`
- `POST /api/v1/forms/advertiser`
- `POST /api/v1/forms/investor`
- `POST /api/v1/forms/press`
- `POST /api/v1/forms/partner`
- `POST /api/v1/forms/ask-leia`
- `POST /api/v1/forms/media-request`

Administrator CRM:

- `GET /api/v1/forms`
- `GET /api/v1/forms/:id`
- `PATCH /api/v1/forms/:id/status`
- `DELETE /api/v1/forms/:id`
- `GET /api/v1/crm/leads`
- `GET /api/v1/crm/leads/:id`
- `PATCH /api/v1/crm/leads/:id`
- `POST /api/v1/crm/leads/:id/notes`
- `POST /api/v1/crm/leads/:id/tags`
- `GET /api/v1/crm/dashboard`

## Advertising and CMS API

Public:

- `GET /api/v1/ads`
- `GET /api/v1/articles`
- `GET /api/v1/articles/:slug`
- `GET /api/v1/videos`
- `GET /api/v1/videos/:slug`
- `GET /api/v1/podcasts`
- `GET /api/v1/podcasts/:slug`
- `GET /api/v1/categories`
- `GET /api/v1/knowledge`
- `GET /api/v1/faqs`
- `POST /api/v1/analytics/content`

Advertising administration:

- `GET|POST /api/v1/ads/admin/campaigns`
- `GET|PATCH /api/v1/ads/admin/campaigns/:id`
- `GET|POST /api/v1/ads/admin/placements`
- `POST /api/v1/ads/admin/creatives`
- `GET /api/v1/ads/admin/advertisers`
- `GET /api/v1/ads/advertiser/dashboard`

CMS administration:

- `GET|POST /api/v1/cms/admin/articles`
- `PATCH /api/v1/cms/admin/articles/:id`
- `POST /api/v1/cms/admin/videos`
- `PATCH /api/v1/cms/admin/videos/:id`
- `POST /api/v1/cms/admin/podcasts`
- `PATCH /api/v1/cms/admin/podcasts/:id`
- Categories, tags, media, pages and FAQs under `/api/v1/cms/admin/*`
- Upload preparation at `POST /api/v1/files/admin/uploads`

## Analytics and Leia

- `POST /api/v1/analytics/events`
- `GET /api/v1/analytics/dashboard`
- `GET /api/v1/analytics/business`
- `GET /api/v1/analytics/funnels`
- `POST /api/v1/analytics/reports`
- `POST /api/v1/leia/chat`
- `GET /api/v1/leia/history`
- `GET /api/v1/leia/recommendations`
- `POST /api/v1/leia/recommendations/outcomes`
- `POST /api/v1/leia/feedback`
- `GET /api/v1/leia/search`
- `GET /api/v1/search`
- `POST /api/v1/leia/personalization`
- `GET /api/v1/leia/analytics/insights`

Analytics events are batch-ingested and designed for later queue/partition processing.
Leia conversation content is encrypted at rest, safety assessed, and never receives a
fabricated generated answer when an approved AI provider is not configured.

Public ingestion is rate limited and validated. CRM routes require an administrator,
super-administrator, CRM manager, sales manager, or support manager role.

## Security model

- Passwords use configurable bcrypt work factors.
- Access tokens are short-lived JWTs.
- Refresh tokens are opaque, hashed at rest, single-session, and rotated.
- Reuse of an invalidated refresh token revokes the user's active sessions.
- Every device session can be listed and revoked independently.
- DTO validation rejects unknown properties.
- CORS, Helmet, throttling, request IDs and consistent error envelopes are enabled globally.

## Production rules

- Inject secrets through a secret manager.
- Set `REDIS_REQUIRED=true`.
- Disable public Swagger unless protected.
- Run `prisma migrate deploy` before starting the new release.
- Put the API behind TLS, a WAF and trusted proxy.
- Connect email, push and object-storage adapters before enabling those workflows.
