# Global launch runbook

## Before opening registrations

- Deploy the API, database migrations, queues, cache, storage and observability to
  staging.
- Complete legal, privacy, security, accessibility and localization review.
- Verify all public forms create durable CRM records and confirmation emails.
- Verify referral attribution, fraud controls, waitlist ordering and invitation
  idempotency.
- Load test registration, confirmation, analytics and media-kit endpoints at campaign
  peaks.
- Configure dashboards and alerts before enabling any campaign.

## Controlled rollout

1. Enable launch features for staff and test tenants.
2. Open one low-risk country/language cohort.
3. Validate confirmation rate, queue latency, CRM delivery and support volume.
4. Expand with percentage and country flags.
5. Pause automatically when error rate, queue age, abuse or email complaints exceed
   thresholds.

## Monetization rollout

- Keep products, prices, payments and advertising disabled until legal, tax and
  provider reviews are complete.
- Use provider-hosted/tokenized payment collection; never handle raw card data.
- Reconcile provider events to immutable revenue records before displaying revenue.
- Clearly label projections separately from actual revenue.
- Require safety approval and sponsorship disclosure for all advertising.

No feature flag should be enabled in production solely because its schema exists.
