# Disaster recovery runbook

## Recovery objectives

- Tier-one database/authentication: RPO 5 minutes, RTO 30 minutes.
- CRM, notifications, search and analytics: RPO 60 minutes, RTO 4 hours.
- Static public website: RPO 24 hours, RTO 30 minutes.

## Backup controls

- Continuous database point-in-time recovery and encrypted daily snapshots.
- Cross-region object replication plus versioning and immutable backup retention.
- Configuration and infrastructure definitions backed up after every approved change.
- Search indexes treated as rebuildable, with daily snapshots for faster recovery.
- Monthly database and configuration restore tests; quarterly full recovery exercise.
- Every restore drill must record the observed RPO/RTO and fail the production
  launch gate if tier-one recovery exceeds RPO 15 minutes or RTO 30 minutes.

## Incident sequence

1. Declare incident, preserve evidence and freeze non-emergency deployments.
2. Identify affected region, tenant, service and data time window.
3. Fail public traffic to healthy static/CDN origins where possible.
4. Restore database and configuration to isolated infrastructure.
5. Validate schema, checksums, authentication, permissions and business totals.
6. Rebuild caches/search, resume queues with idempotency controls, then shift traffic.
7. Monitor reconciliation, notify stakeholders and document the recovery point.
8. Complete post-incident review and close discovered control gaps.

## Included controls

- Admin backup requests create operational records and durable jobs.
- `backup-database.sh` creates a PostgreSQL custom archive and SHA-256 checksum.
- `restore-database.sh` verifies the checksum before restoration.
- Restore tests must use an isolated database, never production.
- PITR, retention locks, cross-region replication and key escrow remain
  cloud-provider controls that must be provisioned before launch.
