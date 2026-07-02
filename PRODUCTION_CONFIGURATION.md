# Production configuration reference

`/.env.production.example` defines the public site and shared provider placeholders. `/apps/api/config/.env.production.example` is the authoritative API template. Real values must be stored in the deployment secret manager.

## Domain

`VITE_SITE_URL` and `SITE_URL` are the single public origin used by generated absolute URLs. `APP_URL`/`API_URL` identify the API, while `FRONTEND_URL` and `CORS_ORIGINS` restrict browser access. All production values must use HTTPS and omit trailing slashes.

## Analytics and consent

Supported provider IDs are GA4, GTM, Meta Pixel, LinkedIn Insight Tag and X Pixel. Client variables use the `VITE_` prefix; server aliases are available for event forwarding. Empty IDs keep each provider disabled. Production analytics remains blocked until the existing consent record grants `analytics`; advertising vendors require `advertising` consent. Never send health details, Leia conversations or direct identifiers in tracking properties.

## Email

Set `EMAIL_PROVIDER` to `resend`, `sendgrid` or `smtp`. Provide only the selected provider credentials plus an approved `EMAIL_FROM`. Production adapters deliver through the official Resend HTTP API, SendGrid HTTP API or authenticated SMTP. Failed jobs use bounded exponential retry and become permanently failed after five attempts. Templates cover family/early-access, advertiser, investor, healthcare, media kit, password reset, contact and internal notifications through the existing template registry and email log. Webhook delivery events must be signature-verified with `WEBHOOK_SECRET` before changing delivery status.

## CRM and spam protection

Form DTOs, lead status transitions, assignment/audit records and repository persistence already live in the API. Use `CRM_SECRET` only server-side. All public forms are throttled. Keep the honeypot empty; enable `RECAPTCHA_REQUIRED` only after both site and secret keys are configured and server-side verification is connected.

## Required before production

Required: final HTTPS origins, database/Redis URLs, JWT and encryption secrets, storage credentials, `CRM_SECRET`, `WEBHOOK_SECRET`, sender identity and one email provider credential. Optional until activated: analytics IDs, CAPTCHA keys, social URLs, Leia API and media origin.

## RC2 provider aliases

RC2 accepts the documented AWS/R2/Supabase storage variables, `RESEND_API_KEY`/`SENDGRID_API_KEY`, `GTM_CONTAINER_ID`, `LINKEDIN_PARTNER_ID`, `COOKIEBOT_ID`, and explicit API/admin/public origins while retaining every earlier variable for compatibility. Development, staging and production templates remain isolated.

The first administrator is created only through the fail-closed `admin:create-super` command after reference permissions are seeded. CMS migrations add persisted revisions and editor locks; apply them through `prisma migrate deploy` before enabling admin publishing workflows.
