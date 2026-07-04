# Blossom Baby Environment Setup

Do not commit real `.env` files. Start from the provided templates:

```sh
cp apps/api/.env.example apps/api/.env
```

For staging and production, use `apps/api/config/.env.staging.example` and `apps/api/config/.env.production.example` as secret-manager inventories. Both modes fail fast when placeholders, local storage or console email are used.

## Required local variables

```dotenv
NODE_ENV=development
PORT=3000
APP_URL=http://localhost:3000
API_URL=http://localhost:3000
FRONTEND_URL=http://localhost:5173
CORS_ORIGINS=http://localhost:5173
DATABASE_URL=postgresql://blossom:blossom_local@localhost:5432/blossom_baby?schema=public
REDIS_URL=redis://localhost:6379
JWT_ACCESS_SECRET=replace-with-a-32-character-local-secret
JWT_REFRESH_SECRET=local-refresh-secret
EMAIL_FROM=no-reply@example.com
EMAIL_PROVIDER=console
STORAGE_PROVIDER=local
STORAGE_BUCKET=blossom-baby-development
```

## Staging requirements

Staging requires isolated, non-placeholder values for:

- `DATABASE_URL`, `REDIS_URL`, `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`
- `EMAIL_PROVIDER`, `EMAIL_API_KEY`, `EMAIL_FROM`
- Google and Apple OAuth credentials and enabled feature flags
- Stripe/PayPal credentials and webhook secrets
- `STORAGE_PROVIDER`, `STORAGE_BUCKET`, `S3_ENDPOINT`, `S3_ACCESS_KEY`, `S3_SECRET_KEY`, `S3_PUBLIC_URL`
- `SENTRY_DSN`, plus analytics keys where used

Use only staging domains in `APP_URL`, `API_URL`, `FRONTEND_URL`, `CORS_ORIGINS` and provider callbacks. Follow `infrastructure/deployment/staging-activation.md` for the approved Vercel + Railway + R2 + Resend workflow.

## Production requirements

Production uses the same variable groups with fully isolated production credentials, databases, buckets, provider projects and domains. Set `NODE_ENV=production`, disable Swagger unless explicitly secured, use production callback/webhook URLs, and inject every secret from a managed secret store.

Never reuse staging OAuth clients, payment keys, webhook secrets, storage buckets, analytics projects, sender identities or database URLs in production.

## Provider variable groups

| Group | Variables |
| --- | --- |
| OAuth | `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `APPLE_CLIENT_ID`, `APPLE_TEAM_ID`, `APPLE_KEY_ID`, `APPLE_PRIVATE_KEY` |
| Payments | `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `PAYPAL_CLIENT_ID`, `PAYPAL_CLIENT_SECRET`, `PAYPAL_WEBHOOK_SECRET` |
| Storage | `S3_ENDPOINT`, `S3_ACCESS_KEY`, `S3_SECRET_KEY`, `S3_PUBLIC_URL`, `STORAGE_BUCKET` |
| Monitoring | `SENTRY_DSN`, `POSTHOG_KEY`, `GA4_MEASUREMENT_ID`, `OTEL_EXPORTER_OTLP_ENDPOINT` |
| Webhooks | `EMAIL_WEBHOOK_SECRET`, `INTERNAL_WEBHOOK_SECRET` |

See the environment templates for the complete, current inventory.
