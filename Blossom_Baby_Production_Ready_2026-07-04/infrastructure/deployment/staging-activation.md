# Staging activation — Vercel + Railway + R2 + Resend

This is the single recommended path for Blossom Baby. Use separate provider projects/accounts or environment scopes for staging and production. Never reuse a production database URL, bucket, OAuth client, payment key or webhook secret in staging.

## 1. Provision staging resources

1. In Railway, create project `blossom-baby-staging` with PostgreSQL and Redis services; copy their private `STAGING_DATABASE_URL` and `STAGING_REDIS_URL`.
2. In Cloudflare R2, create `blossom-baby-staging-public` and `blossom-baby-staging-private`; create a restricted API token and staging CDN/custom domain.
3. In Resend, create a staging sending domain and API key. Do not send campaign mail to real users.
4. In Google, Apple, Stripe and PayPal consoles, create sandbox/staging applications with only the staging callback URLs.
5. In Sentry and PostHog, create separate staging projects.

## 2. Configure Railway services

Create two Railway services from `apps/api`: `api-staging` (`node dist/main.js`) and `worker-staging` (`node dist/worker.js`). Set `NODE_ENV=staging` and populate every variable in `apps/api/config/.env.staging.example` with real staging values. The API intentionally fails startup if OAuth, payment, storage, email, webhook or monitoring secrets are placeholders or development-only modes.

Set public endpoints only after deployment:

- `API_URL=https://api-staging.blossombaby.com`
- `APP_URL=https://api-staging.blossombaby.com`
- `FRONTEND_URL=https://staging.blossombaby.com`
- `CORS_ORIGINS=https://staging.blossombaby.com,https://admin-staging.blossombaby.com`

## 3. Migrate and verify the isolated database

From `apps/api`, with Railway values exported only in the terminal:

```sh
export STAGING_DATABASE_URL='postgresql://...'
export STAGING_REDIS_URL='rediss://...'
npm run db:staging:migrate
npm run db:staging:seed
npm run db:staging:verify
npm run redis:staging:verify
```

Backup and restore rehearsals:

```sh
export DATABASE_URL="$STAGING_DATABASE_URL"
export BACKUP_DIR=./backups/staging
npm run db:staging:backup
export STAGING_RESTORE_FILE=./backups/staging/blossom-YYYYMMDDTHHMMSSZ.dump
export STAGING_RESTORE_CONFIRM=RESTORE_STAGING
npm run db:staging:restore
```

Run restore only against a disposable Railway staging database, then record observed RPO/RTO.

## 4. Deploy frontend and configure providers

Deploy the root project to Vercel as `staging.blossombaby.com`; set only public `VITE_*` values there. Configure OAuth callback URLs, Stripe/PayPal webhooks and Resend webhooks to the API staging domain. Send signed test webhooks, complete payment sandbox success/failure/refund flows, and verify delivery/audit records before enabling staging feature flags.

## 5. Promote to production

Use the same immutable artifact after all staging gates pass. Create separate Railway/R2/Resend/Sentry/PostHog/provider resources and populate `apps/api/config/.env.production.example` from the production secret manager. Production promotion requires the protected GitHub `production` environment and every item in `infrastructure/launch/production-gate.md`.
