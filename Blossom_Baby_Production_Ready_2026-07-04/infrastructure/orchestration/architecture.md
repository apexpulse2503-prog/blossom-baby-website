# Family platform orchestration

Backend 07 introduces an orchestration layer above the existing domain modules.
It does not move authentication, CRM, advertising, analytics, marketplace,
healthcare, community, Leia, notifications or payments into a new monolith.

## Coordination model

- Domain state remains owned by its existing module.
- `FamilyHubModule` produces a read projection across family, children,
  pregnancy, calendar, documents, tasks, appointments, notifications and rewards.
- `TimelineModule` merges append-oriented domain records into a chronological
  family feed without duplicating source records.
- `OrchestrationModule` persists domain events in an outbox, queues publishing,
  creates webhook deliveries and exposes operational status.
- BullMQ queues separate automation, integrations and webhooks from API traffic.
- Webhook secrets are returned once; only hashes are stored.

## Privacy boundaries

- Health record payloads are encrypted before persistence.
- Leia context exposes authorized summaries and identifiers, not decrypted
  medical payloads or document contents.
- Family membership and permission checks protect family-owned resources.
- Document versions remain immutable records referencing private stored assets.

## Extraction path

The outbox and provider-neutral integration records allow healthcare routing,
calendar synchronization, automation and webhook delivery to move into dedicated
workers or services later without changing public API contracts.
