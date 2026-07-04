# TASK_BACKEND_04 — Analytics, Business Intelligence & Leia AI Platform

Implementation date: 2026-06-25

## Result

Blossom Baby now has a unified, consent-compatible analytics ingestion layer, protected analytics and business intelligence dashboards, funnel calculation, report-job preparation, encrypted Leia conversations, safety enforcement, recommendations, personalization, insights and unified content search.

Backend Passes 1–3 remain intact. Authentication, CRM, advertising, CMS, frontend routes and the approved visual design were preserved.

## 1. Analytics modules created

- `AnalyticsModule`
- `EventsModule`
- `TrackingModule`
- Existing `ContentAnalyticsModule` integrated into the unified layer

Tracked event families include:

- Page views and navigation
- Button and CTA clicks
- Language changes
- Form starts/submissions
- Newsletter registrations
- Video, podcast, article, FAQ and knowledge usage
- Social clicks and downloads
- Ad impressions and clicks
- Leia questions, conversations and recommendations
- Future mobile/system events

The public endpoint accepts batches of up to 100 idempotent UUID events and uses bulk inserts with duplicate suppression.

## 2. Dashboard modules created

- `DashboardModule`
- `BusinessIntelligenceModule`
- `ReportsModule`

Analytics dashboard provides:

- Visitors today, week and month
- Sessions
- Unique and returning users
- Country and language distributions
- Top pages
- Traffic sources
- Conversions
- Content engagement

Business dashboard provides:

- Registrations
- Leads
- Advertisers
- Healthcare partners
- Investors
- Newsletter growth
- Article/video/podcast growth
- Advertising impressions, clicks, CTR and spend
- Country distribution
- Revenue preparation flag

## 3. Business intelligence features

Funnel foundations:

- Homepage → Early Access → Registration
- Homepage → Healthcare → Partnership
- Homepage → Advertiser → Lead
- Homepage → Investor → Contact

The implementation calculates step counts and conversion rates over a requested date range. Durable funnel definitions, snapshots and analytics aggregates are prepared for scheduled background jobs.

Report jobs support:

- Daily
- Weekly
- Monthly
- Quarterly
- Yearly

Formats:

- CSV
- Excel preparation
- PDF preparation

Reports are queued as durable records for future worker processing and object-storage delivery.

## 4. Leia modules created

- `LeiaModule`
- `ConversationsModule`
- `RecommendationsModule`
- `KnowledgeEngineModule`
- `SearchModule`
- `PersonalizationModule`
- `InsightsModule`

Leia capabilities:

- Conversation creation and history
- Encrypted message storage
- Redacted analytics text
- Safety assessment
- Medical/emergency escalation
- CMS-grounded content retrieval
- Article, video and podcast recommendations
- Recommendation outcomes
- Personalization response foundation
- Feedback
- Conversation/locale/country/satisfaction insights
- Memory table preparation
- Approved knowledge-source preparation

## 5. Leia safety status

Implemented safeguards:

- Emergency and child-safety escalation
- Medical diagnosis/prescription boundary detection
- Educational healthcare disclaimer
- Professional-care recommendation
- Email and phone redaction
- AES-256-GCM encryption for stored conversation content
- Session/user ownership checks for history
- No raw conversation text in general logs

If no approved AI provider is configured, Leia does not invent a generated answer. It returns a transparent retrieval-based fallback and relevant approved Blossom Baby resources.

Provider configuration is server-only:

- `LEIA_AI_PROVIDER`
- `LEIA_AI_MODEL`
- `LEIA_AI_API_KEY`
- `DATA_ENCRYPTION_KEY`

## 6. APIs created

### Event ingestion

- `POST /api/v1/analytics/events`
- Existing `POST /api/v1/analytics/content`

### Protected analytics and BI

- `GET /api/v1/analytics/dashboard`
- `GET /api/v1/analytics/business`
- `GET /api/v1/analytics/funnels`
- `POST /api/v1/analytics/reports`

### Leia

- `POST /api/v1/leia/chat`
- `GET /api/v1/leia/history`
- `GET /api/v1/leia/recommendations`
- `POST /api/v1/leia/recommendations/outcomes`
- `POST /api/v1/leia/feedback`
- `GET /api/v1/leia/search`
- `POST /api/v1/leia/personalization`
- `GET /api/v1/leia/analytics/insights`

### Unified search

- `GET /api/v1/search`

Unified search covers:

- Articles
- Videos
- Podcasts
- FAQs
- Verified healthcare partners
- Knowledge content through published CMS articles

## 7. Database tables created

Analytics and BI:

- `platform_events`
- `analytics_aggregates`
- `funnel_definitions`
- `funnel_snapshots`
- `generated_reports`

Leia:

- `leia_conversations`
- `leia_messages`
- `leia_safety_assessments`
- `leia_feedback`
- `leia_recommendations`
- `leia_recommendation_outcomes`
- `leia_knowledge_sources`
- `leia_memories`
- `personalization_profiles`

Migration:

`apps/api/prisma/migrations/202606250004_analytics_leia_intelligence/migration.sql`

Indexes cover event type, category, country, language, page, user, anonymous user, session, conversation, safety risk, recommendation subject and knowledge category.

## 8. Performance and scaling preparation

- Batched event ingestion
- Bulk insert with duplicate suppression
- Non-blocking frontend queue and beacon transport
- Aggregate and funnel snapshot tables
- Report job records
- Redis already available for future caching and queues
- Public recommendation/search limits
- CMS and recommendation lazy queries
- Time-range constrained dashboards
- Architecture ready for partitioning `platform_events` and conversation tables

At very high scale, raw events should be partitioned by time and moved through a durable stream before warehouse aggregation.

## 9. Permissions and security

New role:

- Analytics Manager

New permissions:

- Analytics read
- Analytics reports
- Leia insights

Protected:

- Analytics dashboards
- Business intelligence
- Funnels
- Reports
- Leia insights
- Conversation history ownership
- Personalization and memory foundations

Public event, search and Leia endpoints retain validation and rate limits.

## 10. Frontend integration

- Existing consent-aware analytics batching now targets `/api/v1/analytics/events`.
- `.env.example` was corrected to the versioned analytics endpoint.
- Leia client now unwraps the backend’s consistent API response envelope.
- No layout, page, component or visual behavior was changed.

## 11. Swagger status

Swagger includes:

- Event batch DTOs
- Dashboard date-range filters
- Report period and format enums
- Leia chat, feedback, recommendation, personalization and search DTOs
- Public/protected route separation
- Existing identity, CRM, advertising and CMS APIs

## 12. Test status

Passed:

- Prisma formatting and schema validation
- Prisma client generation
- Backend TypeScript
- Backend ESLint
- Backend production build
- 18 unit test suites
- 23 unit tests
- Health e2e test
- Complete frontend typecheck, lint, production build and QA audit

Added tests for:

- Event tracking and event categorization
- Funnels
- Leia emergency safety
- Encrypted conversations
- Recommendations
- Unified search
- Encryption round trips

Live PostgreSQL migration execution remains a staging task because Docker/PostgreSQL/Redis are unavailable on this workstation.

## Remaining tasks for Backend Pass 5

1. Apply all four migrations to staging PostgreSQL.
2. Add Kafka, Kinesis or Redis Streams for millions-of-events ingestion.
3. Partition raw event and conversation tables by date.
4. Add scheduled aggregation, funnel snapshot and report workers.
5. Add CSV generation and production Excel/PDF renderers.
6. Configure an approved AI provider and implement its adapter.
7. Add approved healthcare knowledge ingestion, review expiry and vector indexing.
8. Add semantic embeddings and vector search.
9. Add streaming Leia responses and circuit breakers.
10. Add authenticated cross-session memory inspection/reset APIs.
11. Add personalization consent management and retention automation.
12. Add model evaluation, hallucination checks and human safety review workflows.
13. Add real-user analytics dashboards and admin UI.
14. Add warehouse/BI connectors and privacy-safe data exports.
15. Add OpenTelemetry tracing, cost, latency and quality monitoring for Leia.
