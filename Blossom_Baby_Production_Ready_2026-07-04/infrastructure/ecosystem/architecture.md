# Global family ecosystem architecture

Backend 06 extends the modular NestJS application with independently extractable
family, community, commerce, healthcare and growth domains.

## Domain boundaries

- Family and children own household membership, permissions, pregnancy context,
  timelines and append-oriented child history.
- Community owns localized spaces, membership, posts, comments, reactions,
  bookmarks, reports and moderation state.
- Messaging owns private/group threads and durable messages. A future real-time
  gateway consumes the same thread and participant authorization model.
- Marketplace owns taxonomy, brands, listings, carts and order preparation.
- Subscriptions, premium and payments own plans, entitlements, invoices and
  provider-neutral payment records.
- Appointments and telemedicine own scheduling, reminders, consent, encrypted
  notes and future secure room references.
- Referrals and achievements own growth attribution and reward preparation.
- Leia recommendations consume family, child and pregnancy identifiers only
  through authorized API context and persist explainable recommendation outcomes.

## Scale model

High-volume histories use append-oriented, indexed records. Listings and public
community feeds are cursor/pagination ready. Payment creation is idempotent.
Background notifications and reminders use BullMQ. Country and language are kept
as query dimensions rather than hardcoded enumerations, allowing expansion beyond
the initial seeded regions.

## Provider boundaries

Stripe, PayPal, Apple Pay, Google Pay, video calling, regional payments and
real-time messaging are adapters, not embedded business logic. Production
activation requires credentials, webhook verification, reconciliation, provider
failure tests and compliance approval.
