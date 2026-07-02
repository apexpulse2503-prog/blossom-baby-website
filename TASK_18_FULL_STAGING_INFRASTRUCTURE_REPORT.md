# TASK_18 — Full Staging Infrastructure Activation Status

## Decision

**Real staging infrastructure was not provisioned in this workspace.** The repository is prepared for the required isolated setup, but no provider credentials, cloud project access, domains, or local infrastructure tools were available. Creating Railway/Vercel/R2/Resend/OAuth/Stripe/PayPal resources would require external account authority that was not supplied.

## Evidence checked

| Requirement | Result |
| --- | --- |
| Local `.env` / `apps/api/.env` with staging credentials | Not present. No secret values were read or exposed. |
| Railway, Vercel, Cloudflare Wrangler, Fly CLI availability | Not installed/authenticated. |
| Docker, Postgres client, Redis CLI availability | Not installed. |
| Staging environment template | Present and fail-fast: `apps/api/config/.env.staging.example`. |
| Staging compose profile | Present: `infrastructure/deployment/docker-compose.staging.yml`. |
| Database migration/seed/backup/restore commands | Present under `apps/api` and explicitly require `STAGING_DATABASE_URL`. |
| Redis verification command | Present and explicitly requires `STAGING_REDIS_URL`. |
| Recovery and deployment procedures | Present under `infrastructure/recovery/` and `infrastructure/deployment/`. |

## Ready repository assets

- [Staging activation runbook](infrastructure/deployment/staging-activation.md)
- [Staging environment template](apps/api/config/.env.staging.example)
- [Staging compose profile](infrastructure/deployment/docker-compose.staging.yml)
- [Production gate checklist](infrastructure/launch/production-gate.md)
- [Backup procedure](infrastructure/recovery/backup-database.sh)
- [Restore procedure](infrastructure/recovery/restore-database.sh)
- [Disaster recovery runbook](infrastructure/recovery/disaster-recovery.md)

## Exact external activation prerequisites

1. Railway project access capable of creating isolated staging PostgreSQL, Redis, API and worker services.
2. Vercel project access for `staging.blossombaby.com`.
3. Cloudflare account/token for two staging R2 buckets and staging CDN/domain configuration.
4. Resend/SMTP staging sender domain and API key.
5. Google, Apple and Facebook sandbox OAuth clients and approved callback URLs.
6. Stripe test-mode and PayPal sandbox keys plus webhook secrets.
7. Sentry/PostHog staging projects and keys.
8. DNS/SSL authority for the required staging hostnames.

## Commands to execute after credentials are supplied

```sh
cd apps/api
export STAGING_DATABASE_URL='postgresql://...'
export STAGING_REDIS_URL='rediss://...'
npm run db:staging:migrate
npm run db:staging:seed
npm run db:staging:verify
npm run redis:staging:verify
```

Then deploy API and worker with the real staging environment, configure provider callbacks/webhooks, run signed webhook tests, storage upload/download/signed-URL/delete tests, payment success/failure/refund tests, email delivery/bounce tests, and backup/restore on a disposable staging database.

## Remaining blockers

All TASK_18 success criteria requiring external state remain blocked until the prerequisites above are provided. This is an authorization/access limitation, not a backend-core defect. No staging/production resource was altered, and no secret was created or guessed.
