# Blossom Baby Backend API Contract

Base URL: `/api/v1`. All mutating authenticated endpoints require `Authorization: Bearer <accessToken>` unless noted otherwise. Public webhook endpoints use provider-specific signature headers rather than bearer credentials.

| Domain | Primary endpoints |
| --- | --- |
| Authentication | `/auth/register`, `/auth/login`, `/auth/refresh`, `/auth/logout`, `/auth/logout-all`, `/auth/email/verify`, `/auth/phone/*`, `/auth/password/*`, `/auth/google`, `/auth/google/callback`, `/auth/apple`, `/auth/apple/callback` |
| Users and sessions | `/users`, `/sessions`, `/preferences`, `/security`, `/roles`, `/permissions` |
| Forms and CRM | `/forms/*`, `/leads`, `/crm/*`, `/business-accounts` |
| Advertising | `/ads`, `/campaigns`, `/campaign-groups`, `/advertisers`, `/ad-slots`, `/analytics` |
| Billing and payments | `/billing`, `/invoices`, `/payments`, `/payments/sessions`, `/refunds`, `/subscriptions`, `/promotions` |
| Content and media | `/cms`, `/articles`, `/videos`, `/podcasts`, `/media`, `/files`, `/knowledge` |
| Analytics and Leia | `/analytics`, `/events`, `/tracking`, `/leia`, `/conversations`, `/recommendations` |
| Family and healthcare | `/family`, `/children`, `/family-hub`, `/appointments`, `/health-records`, `/healthcare-network` |
| Webhooks | `/webhooks/stripe`, `/webhooks/paypal`, `/webhooks/email`, `/webhooks/internal` |
| Operations | `/health`, `/health/live`, `/health/ready`, `/docs` |

## Compatibility guarantee

The legacy `/ads`, `/payments`, `/subscriptions`, orchestration webhook subscription APIs, and all previously versioned routes remain supported. The TASK_BACKEND_09 and TASK_BACKEND_10 routes are additive aliases and operational extensions.

## Webhook delivery contract

All inbound endpoints accept JSON. When a provider secret is configured, a HMAC SHA-256 signature is required (`stripe-signature`, `paypal-transmission-sig`, or `x-webhook-signature` depending on endpoint). A provider event identifier is used for idempotency. Without a configured secret the endpoint runs in explicitly recorded mock mode and must not be exposed as a live provider integration.

## Pagination and limits

Public collections must use bounded `limit`/`take` controls. Analytics delivery-event batches are limited to 500 entries by the monetization module. Individual integrations should maintain a maximum 100–200 record response window unless an export/report job is used.
