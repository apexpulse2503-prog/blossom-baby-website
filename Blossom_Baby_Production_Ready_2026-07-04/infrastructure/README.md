# Blossom Baby enterprise infrastructure foundation

This folder defines provider-neutral production expectations. It does not claim that
cloud resources, vendor accounts or secrets have been deployed.

The target topology is:

`CDN/WAF -> public web -> API gateway -> domain services -> database/cache/queues/storage`

Admin and future mobile clients use the same versioned gateway. Background workers
handle notifications, media, analytics, indexing, reports, integrations, backups and
future AI workloads. Observability, authorization, tenant isolation and audit logging
cross every service boundary.

The platform begins as a modular monolith or small service set and preserves clear
domain boundaries so high-volume modules can be extracted independently. This avoids
premature operational complexity while remaining ready for horizontal scaling.

## Implemented operational entry points

- API: `node apps/api/dist/main.js`
- Worker: `node apps/api/dist/worker.js`
- Health: `/health`, `/health/live`, `/api/v1/infrastructure/health`
- Prometheus: `/api/v1/infrastructure/metrics`
- Admin controls: settings, feature flags, backups and audit APIs
- Local stack: `docker compose up --build`
- Local monitoring: `docker compose --profile monitoring up --build`

PostgreSQL is the system of record. Redis supplies queues, dead-letter queues,
distributed caching, login protection and adaptive rate ceilings. Production must
use managed PostgreSQL with connection pooling and PITR, managed Redis, remote
object storage, a secret manager and an approved observability exporter.
