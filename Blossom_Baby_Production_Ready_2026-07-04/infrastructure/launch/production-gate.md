# Production launch gate

This checklist is a release control, not a claim that external infrastructure is configured. The release manager records evidence for every item; any unchecked P1 item blocks production promotion.

## Environment isolation

- [ ] Separate production and staging databases, Redis clusters, object-storage buckets, analytics projects, email accounts, OAuth clients, payment accounts and secret-manager paths.
- [ ] DNS and TLS verified for `app`, `admin` and `api` production and staging hostnames.
- [ ] CORS, callback URLs, CDN origins and webhook endpoints match only the intended environment.

## Data resilience

- [ ] PostgreSQL TLS, connection pooling, monitoring and point-in-time recovery enabled.
- [ ] Daily 30-day, weekly 12-week and monthly 12-month encrypted backups configured.
- [ ] Isolated restore drill demonstrates RPO <= 15 minutes and RTO <= 30 minutes.
- [ ] Object storage versioning, replication and signed-URL policy are verified.

## External integrations

- [ ] SPF, DKIM and DMARC verified for every production sending identity.
- [ ] Google and Apple OAuth code exchange, state/nonce, account linking and logout tested on desktop and mobile browsers.
- [ ] Stripe and PayPal sandbox success/failure/refund/renewal/webhook flows reconciled to billing records.
- [ ] Provider webhook signatures validated using production-equivalent secrets; mock mode is disabled.

## Runtime and operations

- [ ] API, worker, Redis and monitoring health checks are green after deploy and after restart.
- [ ] Sentry/telemetry, dashboard, alert destinations and escalation owner are verified.
- [ ] k6 results at 100, 500 and 1,000 users meet approved SLOs without data loss or unacceptable queue age.
- [ ] Auth, forms, CRM, advertising, analytics, Leia, storage and healthcare critical journeys pass staging QA.

## Promotion

- [ ] CI artifact digest is immutable and already promoted through staging.
- [ ] GitHub production environment has required reviewers enabled.
- [ ] P0 = 0, P1 = 0 and the readiness score is >= 95.
- [ ] Rollback owner, release version and customer communication plan are recorded.
