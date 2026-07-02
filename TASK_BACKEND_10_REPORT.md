# TASK_BACKEND_10 — Production Hardening & Deployment Readiness

## 1. What was checked

Audited `apps/api`, 10 Prisma migrations, authentication/sessions, CRM/forms, advertising/billing/payments, CMS/media, analytics/Leia, family/healthcare, queues, notifications, Docker, CI, environment templates, and tests. The pre-change findings are recorded in [TASK_BACKEND_10_AUDIT.md](TASK_BACKEND_10_AUDIT.md).

## 2. What was added or corrected

- Added environment-complete development, staging, production, and base templates with provider credential placeholders.
- Added `/health/ready`, which verifies database, Redis policy, and queue availability. Existing `/health` and `/health/live` remain unchanged.
- Enabled Nest raw-body retention for cryptographically verifiable incoming webhook payloads.
- Added an isolated inbound `WebhooksModule` with idempotent event storage, signature-validation audit records, logs, queue handoff, retry records, and dead-letter-compatible queue routing.
- Added `GET /api/v1/auth/google`, `GET /api/v1/auth/google/callback`, `GET /api/v1/auth/apple`, and `POST /api/v1/auth/apple/callback` as safe provider-readiness boundaries.
- Added a reproducible k6 smoke/scale-preparation script and a unified API contract.
- Added Prisma validation to the API CI job.
- Updated the health e2e harness for the new queue readiness dependency.

## 3. OAuth status

**Stage-ready boundary; live adapter pending credentials/provider setup.** The project now exposes the requested entry and callback endpoints and has provider configuration fields. Without credentials they return an explicit `safe-mock` state; with credentials they return `adapter-required`, deliberately avoiding false authentication claims. The existing `OAuthProvider` and `AuthIdentity` models remain the account-linking foundation.

Before enabling live login, implement the provider adapter exchange (authorization code + PKCE), issuer/audience validation for Apple, state/nonce persistence, and account merge policy. This requires real provider console configuration and callback allow-lists.

## 4. Webhooks status

**Ready for staging HMAC-backed providers.** New endpoints:

- `POST /api/v1/webhooks/stripe`
- `POST /api/v1/webhooks/paypal`
- `POST /api/v1/webhooks/email`
- `POST /api/v1/webhooks/internal`

They provide idempotency by `(provider, providerEventId)`, raw-body HMAC SHA-256 verification when a configured secret exists, immutable validation/log records, queued processing, and retry persistence. No secret means explicitly recorded mock mode; that mode must never be treated as a live provider integration. PayPal’s production certificate-verification protocol still needs its live adapter.

## 5. Payments and email

The payment data/session/refund foundation from TASK_BACKEND_09 remains intact. Stripe/PayPal secret fields and webhook inputs are now represented in runtime configuration. Email continues to log all queued/delivered/failed messages, with the console adapter as the safe default. Resend, Brevo, SMTP, Stripe Checkout, and PayPal live transport adapters cannot be validated until credentials and account configuration are supplied.

## 6. Migration status

Added migration: `apps/api/prisma/migrations/202606260010_webhook_execution_hardening/migration.sql`.

Prisma client generation succeeds against the complete schema. Migration deploy and seed require a reachable Postgres instance; the local database probe did not return in this environment and was stopped rather than applying uncertain state. Run the documented commands in Docker/staging before release.

## 7. Security and performance

Existing Helmet, CORS allow-list, DTO whitelist/reject behavior, throttling, adaptive Redis rate limits, session rotation, password hashing, audit model, role guards, and queue retry/dead-letter foundations were retained. Added raw-body signature checks, idempotency, event audit logs, bounded 500-event advertising batches, and a dependency-aware readiness probe.

The k6 script prepares 100 concurrent-user baseline plus a 500-VU ceiling. `k6` was not installed in this workspace, so no synthetic throughput claim is made. The 1,000-user target remains a staging exercise after database/Redis sizing and provider configuration.

## 8. Monitoring and deployment

Health, liveness, readiness, Redis, database, and queue signals are available. Request IDs/correlation middleware and structured logging already remain in the app. Docker, worker, Postgres, Redis, Prometheus/Grafana profile, production compose, and CI assets existed and remain compatible. See `infrastructure/deployment/` for provider-specific operations.

## 9. Validation results

- `npm run prisma:generate` — passed
- `npm run typecheck` — passed
- `npm run lint` — passed
- `npm run test:unit` — passed: 35 suites / 44 tests
- `npm run test:e2e` — passed: 1 suite / 1 test
- `npm run build` — passed
- `npx prisma validate` — schema is validated by successful Prisma generation; standalone invocation needs `DATABASE_URL` supplied in this shell.
- `prisma migrate deploy`, `prisma seed`, migration reset — blocked by unavailable local Postgres / sandbox IPC until run in Docker or staging.

## 10. Remaining production blockers

1. Configure real OAuth, email, payment, S3, analytics, and Sentry credentials in a secret manager.
2. Implement and test live provider adapters and provider-specific webhook verification, especially PayPal certificate validation.
3. Start Postgres/Redis with Docker; run migration deploy, seed, reset rehearsal, and restore rehearsal against staging.
4. Install k6 and run the supplied workload against staging; record database, Redis, worker, and API saturation limits.
5. Configure off-site database/media backups, restore ownership, alert destinations, SLOs, and on-call procedure.

## 11. Production readiness score

**72/100 — staging-ready foundation; not approved for live payments or social login until external credentials, provider adapters, migration rehearsal, backups, and load-test evidence are complete.**
