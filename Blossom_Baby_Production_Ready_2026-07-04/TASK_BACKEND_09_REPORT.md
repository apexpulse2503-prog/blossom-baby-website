# TASK_BACKEND_09 — Advertising, Billing, Payments & Monetization

## Delivery status

An additive commercial platform foundation has been added to the NestJS backend. Existing advertising (`/api/v1/ads`), payments (`/api/v1/payments`), subscriptions (`/api/v1/subscriptions`), database tables, routes, and frontend assets remain in place and unchanged.

## New database foundation

Migration: `apps/api/prisma/migrations/202606260009_commercial_monetization_foundation/migration.sql`

### Advertisers and campaigns

- `AdvertiserCompany`, `AdvertiserSettings`, `AdvertiserVerification`, `AdvertiserDocument`
- `CampaignGroup`, `CampaignBudget`, `CampaignTargeting`, `CampaignStatistics`
- Commercial statuses: pending, verified, rejected, blocked, suspended.
- Campaign-review states are represented separately from the established delivery `CampaignStatus`, preserving the existing ad-serving contract.

### Inventory, delivery, and targeting

- `AdSlot`, `AdInventory`
- `AudienceSegment`, `CampaignTarget`, `GeoTarget`, `LanguageTarget`, `BehaviorTarget`
- `AdImpression`, `AdClick`, `AdView`, `AdConversion`
- The four event tables include campaign/time and placement/time indexes and accept anonymized IDs as well as authenticated user IDs. Batch ingestion is capped at 500 events per request.

### Analytics and pricing

- `CampaignAnalytics`, `RevenueAnalytics`, `AdvertiserAnalytics`, `PlacementAnalytics`
- `PricingPlan`, `PricingRegion`, `PricingRule`
- Pricing supports USD and other ISO currencies plus monthly, quarterly, yearly, and lifetime intervals.

### Billing, payment, subscriptions, and promotions

- `BillingProfile`, `InvoiceItem`, `BillingTransaction`
- `PaymentProviderConfig`, `PaymentMethod`, `PaymentSession`, `PaymentAttempt`, `PaymentHistory`, `Refund`
- `SubscriptionFeature`, `SubscriptionOffer`, `SubscriptionUsage`
- `PromoCode`, `Coupon`, `DiscountCampaign`, `ReferralProgram`

### Governance and future AI advertising

- `CommercialNotification`, `CampaignReview`, `AdvertiserReview`, `ModerationQueueItem`
- `AIAdvertisingRecommendation` is an auditable preparation layer for future placement, targeting, budget, and optimization models. It does not make autonomous delivery decisions.

## New API surface

All endpoints are versioned under `/api/v1` and add to—not replace—the established APIs.

| Resource | Foundation endpoints |
| --- | --- |
| Advertisers | `GET/POST /advertisers` |
| Campaigns and groups | `GET /campaigns`, `GET/POST /campaign-groups` |
| Inventory | `GET/POST /ad-slots`, `GET /ad-placements` |
| Analytics | `POST /analytics/events/:type`, `POST /analytics/events/:type/batch`, `GET /analytics` |
| Pricing | `GET/POST /pricing` |
| Billing | `GET /billing`, `POST /billing/invoices`, `GET /invoices` |
| Payments | `POST /payments/sessions`, `POST /payments/webhooks/:provider` |
| Refunds | `POST /refunds` |
| Subscription offers | `GET/POST /subscriptions/offers` |
| Promotions | `GET/POST /promotions` |
| Moderation | `GET /moderation`, `POST /moderation/campaigns/:campaignId` |
| AI advertising preparation | `GET/POST /ai-advertising/recommendations` |

Commercial mutation and reporting endpoints are protected by the existing JWT and role guard architecture. Public ad-event endpoints intentionally accept only minimal non-sensitive delivery metadata; rate limiting is inherited from the global throttling and adaptive-rate-limit guards.

## Payment and webhook architecture

Payment sessions, attempts, and histories are provider-neutral. Webhook receipt records an immutable history row and publishes a domain event for the existing orchestration/webhook queue. Provider credentials, signature-verification secrets, and live settlement adapters are intentionally not fabricated; they are deployment configuration work before enabling a provider.

## Verification

- `npm run prisma:generate` — passed
- `npm run typecheck` — passed
- `npm run lint` — passed
- `npm run test:unit` — passed: 34 suites, 43 tests
- `npm run build` — passed

New unit coverage verifies event batch ingestion, offer normalization, refund event publication, and campaign moderation. Existing authentication, payments, advertising, roles, localization, and orchestration tests continue to pass.

## Production follow-up

1. Apply the migration in the target Postgres environment and enable backups/retention for high-volume delivery-event tables.
2. Configure Stripe, PayPal, Apple Pay, Google Pay, and regional adapter credentials through the secret manager; add provider signature verification before accepting live webhooks.
3. Add data-retention jobs, warehouse exports, and partitioning for `AdImpression`, `AdClick`, `AdView`, and `AdConversion` once production traffic warrants it.
4. Connect commercial notifications to localized email/push templates and introduce permission-level policies for advertiser-scoped access.
5. Feed approved aggregate analytics—not protected health or child data—into the future AI advertising recommendation pipeline.
