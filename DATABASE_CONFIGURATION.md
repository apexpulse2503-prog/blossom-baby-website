# Database configuration

The API uses PostgreSQL through Prisma and Redis for cache, queues and distributed coordination. Development, staging and production require separate URLs, credentials and storage. Production should use managed pooling or a provider pooler compatible with Prisma; direct migration credentials should be isolated from runtime credentials.

Pipeline: backup → `prisma validate` → `prisma generate` → `prisma migrate deploy` → API build → readiness probe → smoke tests. Never use `migrate dev` in production. Backups are queued and audited; restore is an explicit privileged runbook operation and must be rehearsed in staging.

Health endpoints: `/health/live`, `/health/ready`, `/health`, `/infrastructure/health` and Prometheus-compatible `/infrastructure/metrics`. Monitor connection saturation, query latency, migration drift, replication/backup age and restore-test results. Seed scripts create reference roles/permissions only; `admin:create-super` is separately confirmed and never runs automatically.
