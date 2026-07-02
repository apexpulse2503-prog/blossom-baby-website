# Deployment environments

## Development

- Local Vite client and isolated development API/database.
- Synthetic or anonymized data only.
- Debug logs permitted; secrets supplied through local ignored environment files.
- Feature flags may enable unfinished modules for developers.

## Staging

- Production-equivalent topology and migrations.
- Separate domains, database, storage buckets, queues, encryption keys and vendor
  accounts.
- Release candidates receive integration, migration, accessibility, security and
  smoke testing here.
- No production personal data unless explicitly anonymized and approved.

## Production

- Multi-zone services behind CDN, WAF and API gateway.
- Managed database with point-in-time recovery, read replicas and connection pooling.
- Object storage with cross-region replication and immutable backup policy.
- Distributed cache, durable queues, centralized logging, tracing and alerting.
- Secrets delivered at runtime from a secret manager; never built into client assets.

## Release and rollback

1. Build one immutable artifact and promote the same digest through environments.
2. Run backward-compatible database migrations before application traffic shifts.
3. Deploy workers, API, then web clients using canary or blue/green rollout.
4. Validate health checks, error rate, latency and core business journeys.
5. Roll back traffic to the prior artifact when thresholds fail.
6. Database changes use expand/migrate/contract; destructive contract migrations
   happen only after the previous application version is retired.

Environment variables are validated at service startup. Missing secrets fail closed.
Frontend variables use the `VITE_` prefix and may contain only public configuration.
