# Observability and monitoring

Every service emits structured logs, metrics and distributed traces with request,
trace, actor and tenant correlation IDs. Personal data and credentials are redacted.

## Required dashboards

- Public website availability, Core Web Vitals and CDN cache ratio.
- API request rate, status codes, p50/p95/p99 latency and saturation.
- Authentication success/failure, suspicious activity and session revocation.
- Database connections, CPU, storage, replication lag and slow queries.
- Queue depth, processing age, retries and dead-letter count.
- Media processing throughput, failures, streaming errors and origin load.
- Email/notification accepted, delivered, bounced and complaint rates.
- CRM leads, analytics ingestion delay and integration synchronization failures.

## Initial service objectives

- Public website availability: 99.95%.
- API availability: 99.9%.
- API p95 latency: below 500 ms for standard reads.
- Error rate: below 1% over five minutes.
- Analytics ingestion delay: below five minutes.
- Critical queue age: below two minutes.

Alerts route by severity and include the runbook, deployment version and trace links.
Synthetic checks cover localized homepage, form API, authentication, search, media
delivery and health endpoints.

## Implemented foundation

- JSON request logs include request ID, actor ID, route, status and duration.
- `/api/v1/infrastructure/metrics` exposes initial Prometheus process gauges.
- `/api/v1/infrastructure/health` checks PostgreSQL, Redis, queues, storage,
  environment, deployment metadata and telemetry configuration.
- Queue health includes waiting, active, delayed, failed, completed and
  dead-letter counts.
- `TelemetryService` is the stable adapter seam for Sentry-compatible error
  reporting and OpenTelemetry export.
- Prometheus alert rules and optional Grafana/Prometheus containers are included.

Before production, connect the selected telemetry vendor, add API and business
histograms/counters, provision alert routing and validate metric cardinality under
representative traffic.
