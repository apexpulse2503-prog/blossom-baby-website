# TASK_BACKEND_02 — CRM, Forms, Business Accounts & Lead Management

Implementation date: 2026-06-25

## Result

The TASK_BACKEND_01 NestJS identity foundation now includes a working business backend for website form ingestion, durable lead storage, CRM administration, newsletter subscriptions, business account specialization, and provider-neutral email queues.

The approved frontend design, pages, routes, components, localization and form layouts were not changed. Only the existing CRM transport adapter was updated so configured production environments submit to the new versioned API instead of performing three separate browser-side writes.

## 1. Modules created

- `FormsModule`
- `LeadsModule`
- `CrmModule`
- `NewsletterModule`
- `BusinessAccountsModule`
- `HealthcarePartnersModule`
- `AdvertisersModule`
- `InvestorsModule`
- `PartnersModule`
- `EmailModule`

Existing and reused:

- `NotificationsModule`
- `AuthModule`
- `PermissionsModule`
- `DatabaseModule`
- `RedisModule`

## 2. Database tables created

- `form_submissions`
- `leads`
- `lead_notes`
- `lead_activities`
- `business_accounts`
- `healthcare_partner_profiles`
- `advertiser_profiles`
- `investor_profiles`
- `newsletter_subscribers`
- `email_logs`

Migration:

`apps/api/prisma/migrations/202606250002_crm_forms_business/migration.sql`

Indexed fields include email, form type, lead type, status, country, language, creation time, company name, score, email queue status, and profile workflow statuses.

IP data is stored as a one-way hash in the `ip_address` field rather than retaining a raw address. This satisfies abuse correlation while reducing unnecessary personal-data exposure.

## 3. API endpoints created

### Public forms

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

### Protected form administration

- `GET /api/v1/forms`
- `GET /api/v1/forms/:id`
- `PATCH /api/v1/forms/:id/status`
- `DELETE /api/v1/forms/:id`

Delete is implemented as an auditable archive operation rather than destructive record removal.

### Protected CRM

- `GET /api/v1/crm/leads`
- `GET /api/v1/crm/leads/:id`
- `PATCH /api/v1/crm/leads/:id`
- `POST /api/v1/crm/leads/:id/notes`
- `POST /api/v1/crm/leads/:id/tags`
- `GET /api/v1/crm/dashboard`

## 4. CRM features

- Paginated lead list
- Lead detail with original form submission
- Search by name, email, company and message
- Filtering by lead type, status, country, language, tag and minimum score
- Tags
- Internal notes
- Activity timeline
- Status updates
- Assignment field and assignment activity preparation
- Archive lifecycle
- Business account and specialized profile detail
- Newsletter status detail
- Dashboard aggregates
- Export permission and activity preparation

Dashboard returns:

- Total leads
- New leads
- Early Access count
- Newsletter count
- Advertiser leads
- Healthcare leads
- Investor leads
- Country distribution
- Language distribution
- Recent submissions

## 5. Lead pipeline

Lead types:

- Early Access User
- Parent
- Pregnant User
- Healthcare Partner
- Advertiser
- Investor
- Press
- Partner
- Newsletter Subscriber
- Media Contact

Lead statuses:

- New
- Verified
- Contacted
- Qualified
- Negotiation
- Approved
- Rejected
- Waiting
- Converted
- Archived

Scoring considers form type, country, company, message quality, source page, UTM source, business role and specialized healthcare/advertiser/investor signals. Scores are capped at 100.

Each public request atomically creates:

1. Form submission
2. Lead
3. Initial activity
4. Relevant business or newsletter profile
5. Audit record

Confirmation and internal notification emails are queued immediately after the transaction succeeds.

## 6. Business account system

Account types:

- Advertiser
- Healthcare
- Investor
- Partner
- Media

Healthcare profile types:

- Doctor
- Clinic
- Hospital
- Maternity Hospital
- Laboratory
- Insurance
- Development Center

Advertiser profiles support budget range, campaign interest and all specified advertising format interests.

Investor profiles support investment range/type, requested documents and meeting state.

The existing compact Contact form can still create healthcare, advertiser, investor and media business profiles based on its selected topic without changing the approved UI.

## 7. Email system status

Implemented:

- Provider interface
- Provider enum for Resend, Brevo, SendGrid, SMTP and Console
- Console adapter for local integration
- Template-key architecture
- Durable `email_logs` queue
- Queue status lifecycle
- Confirmation template preparation for every form type
- Internal notifications for high-value business and contact submissions
- Batch delivery worker method preparation

Production provider credentials are intentionally absent. Backend Pass 3 must add the selected provider adapter and a durable queue worker.

## 8. Swagger status

All controllers are included in runtime Nest Swagger generation.

Documented surfaces include:

- Public form DTO fields
- Form enums and validation constraints
- CRM query filters
- CRM update, note and tag DTOs
- Bearer-protected administrator endpoints
- Existing authentication, users, sessions and health endpoints

Development/staging documentation remains available at `/docs` and `/docs/openapi.json`.

## 9. Security and authorization

Public forms:

- Global and route-specific rate limiting
- DTO validation
- Unknown-property rejection
- Email, URL and field-length validation
- Hashed IP tracking
- User-agent/device/browser capture
- Request IDs and audit events
- Spam-control integration point

Protected roles:

- Administrator
- Super Administrator
- CRM Manager
- Sales Manager
- Support Manager

The new CRM roles and permissions are included in the Prisma seed.

## 10. Frontend integration

`src/crm/repository.ts` now maps the existing website lead contract into the new form API.

The adapter:

- Uses `VITE_CRM_API_URL` or `VITE_API_ORIGIN`
- Targets `/api/v1/forms/*`
- Preserves UTM, source page, consent, device, browser and localization context
- Allows one backend transaction to replace separate lead/activity/profile writes
- Keeps volatile browser storage only as the local UI fallback when no API URL is configured

No frontend form markup, visual state, layout or route changed.

## 11. Test status

Passed:

- Prisma schema validation and formatting
- Prisma client generation
- Backend TypeScript
- Backend ESLint
- Backend production build
- 8 unit test suites
- 10 unit tests
- Health e2e test
- Frontend TypeScript
- Frontend ESLint
- Frontend production build
- Frontend QA audit

Added test coverage for:

- Form submission and lead creation
- CRM list/filter foundation
- Newsletter subscription normalization
- Email queue mock
- Role protection
- DTO validation

Docker/PostgreSQL/Redis are not installed on this workstation, so the new migration could not be executed against a live database locally. Docker Compose remains prepared to run migrations and seed data automatically.

## Remaining tasks for Backend Pass 3

1. Run both Prisma migrations against staging PostgreSQL.
2. Add real PostgreSQL integration tests for all public forms and CRM mutations.
3. Select and implement Resend, Brevo, SendGrid or SMTP delivery.
4. Add BullMQ or equivalent Redis-backed workers for emails and notifications.
5. Add email verification, unsubscribe and bounce/complaint webhooks for newsletters.
6. Add CAPTCHA/bot scoring, duplicate suppression and distributed Redis rate limits.
7. Add CRM assignment rules, SLAs, reminders and sales automation.
8. Implement CSV export with audit trails and permission checks.
9. Add healthcare document verification and secure document storage.
10. Add advertiser campaign and investor data-room workflows.
11. Add admin dashboard frontend using the protected CRM API.
12. Add retention, deletion and consent-policy automation.
13. Add production email/domain configuration and internal recipient lists.
14. Add OpenTelemetry metrics for form conversion, queue latency and CRM activity.
