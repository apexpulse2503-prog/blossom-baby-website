# TASK_BACKEND_13 — Real Staging & External Services Activation

## Status

**Repository activation complete; real external-service activation blocked by absent credentials and cloud access.** This task reduced P1 repository gaps by making staging fail fast and by providing isolated operational commands. It does not claim a real staging deployment because no Railway/Neon, Redis, R2, Resend, OAuth, Stripe, PayPal, Sentry or DNS credentials were available in the workspace.

## What was implemented

1. **Strict staging/production startup validation**
   - `staging` and `production` now reject placeholder secrets, console email, local storage, and disabled Google/Apple OAuth.
   - Required provider values cover database, Redis, auth, email, OAuth, payment, webhooks, storage and Sentry.
   - The staging and production examples are grouped by module and show the intended non-local provider modes.

2. **Isolated staging database commands**
   - `npm run db:staging:migrate`
   - `npm run db:staging:seed`
   - `npm run db:staging:backup`
   - `npm run db:staging:restore`
   - `npm run db:staging:verify`
   - Each command requires `STAGING_DATABASE_URL`; it never falls back to `DATABASE_URL`, preventing accidental production use. Restore additionally requires `STAGING_RESTORE_CONFIRM=RESTORE_STAGING`.

3. **Redis staging verification**
   - `npm run redis:staging:verify` requires `STAGING_REDIS_URL` and runs ping plus cache write/read/delete verification.

4. **Single recommended activation path**
   - [staging-activation.md](infrastructure/deployment/staging-activation.md) specifies Vercel + Railway API/worker/Postgres/Redis + Cloudflare R2 + Resend + Sentry/PostHog, with exact deployment and verification commands.

## Verification results

| Check | Result |
| --- | --- |
| Prisma client generation | Passed |
| Typecheck | Passed |
| Lint | Passed |
| Unit tests | Passed: 35 suites, 45 tests |
| Backend build | Passed |
| Health e2e | Passed |
| Staging DB command safety | Passed: correctly refuses to run without `STAGING_DATABASE_URL` |
| Staging Redis command safety | Passed: correctly refuses to run without `STAGING_REDIS_URL` |

## External service status

| Service | Status | Activation requirement |
| --- | --- | --- |
| Staging PostgreSQL | Not connected | Provide isolated `STAGING_DATABASE_URL`, run migrate/seed/verify/backup/restore. |
| Staging Redis | Not connected | Provide isolated `STAGING_REDIS_URL`, run Redis verification. |
| Cloudflare R2 / S3 | Not connected | Provide real endpoint, bucket, scoped keys and CDN URLs; perform upload/download/signed URL/delete test. |
| Resend / Brevo / SMTP | Not connected | Provide verified staging sending identity and provider credentials; execute template delivery matrix. |
| Google / Apple OAuth | Not connected | Provide sandbox clients, callbacks and enable flags; complete code-exchange/account-linking adapter acceptance. |
| Stripe / PayPal | Not connected | Provide sandbox keys/webhook secrets and complete checkout/failure/refund/renewal reconciliation. |
| Webhooks | Code ready, not live verified | Send signed provider events after secrets are configured; verify queue, retry and logs. |
| Backups / restore | Commands ready, not rehearsed | Run only against isolated staging and record RPO/RTO evidence. |

## Remaining blockers

The P1 blockers are reduced from unspecified repository gaps to specific external activation steps, but they are not eliminated:

1. Provision and supply real isolated staging services and secrets.
2. Connect live provider adapters for email, storage, OAuth and payments; current code preserves safe boundary/mock behavior but cannot send or charge without provider credentials.
3. Run migration, staging seed, backup/restore rehearsal, signed webhooks, provider sandbox flows and k6 workloads against the staging URL.
4. Enable the protected staging deployment path and validate DNS/TLS/CDN/callback origins.

## Production readiness score

**82/100 — staging activation is executable and fail-safe from the repository, but no real external services have yet been verified.** The target >=86 requires the owner to execute the documented staging activation with actual credentials and attach its evidence.
