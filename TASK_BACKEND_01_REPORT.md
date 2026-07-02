# TASK_BACKEND_01 — Backend Core & Identity Foundation

Implementation date: 2026-06-25

## Result

Blossom Baby now includes a standalone NestJS backend application at `apps/api`. It is isolated from the approved React/Vite website, preserves every frontend route and visual surface, and is structured for future monorepo expansion.

The backend compiles and its unit/e2e foundations pass. PostgreSQL and Redis runtime services are defined in Docker Compose. This workstation does not have Docker, PostgreSQL, or Redis binaries installed, so container startup and a live database migration could not be executed locally; schema validation, Prisma client generation, migration files, API compilation, mocked health e2e, and frontend regression validation were completed.

## 1. Backend architecture diagram

```mermaid
flowchart LR
  Web["Blossom Baby Website"] --> API["NestJS REST API /api/v1"]
  Mobile["Future Mobile Apps"] --> API
  Partners["Future Partner/Admin Clients"] --> API

  API --> Security["Helmet, CORS, validation, throttling"]
  API --> Identity["Auth and Identity"]
  API --> Users["Users, profiles, settings"]
  API --> Access["Roles and permissions"]
  API --> Health["Health and observability"]
  API --> Foundations["Storage, notifications, feature flags"]

  Identity --> Postgres["PostgreSQL via Prisma"]
  Users --> Postgres
  Access --> Postgres
  Foundations --> Postgres
  API --> Redis["Redis cache/session/job preparation"]

  Postgres --> Migrations["Prisma migrations and seed"]
  API --> Swagger["Swagger/OpenAPI"]
```

## 2. Folder structure

```text
apps/api/
├── config/
│   ├── .env.development.example
│   ├── .env.staging.example
│   └── .env.production.example
├── prisma/
│   ├── migrations/202606250001_identity_foundation/
│   ├── schema.prisma
│   └── seed.ts
├── src/
│   ├── common/
│   │   ├── decorators/
│   │   ├── filters/
│   │   ├── interceptors/
│   │   ├── middleware/
│   │   └── types/
│   ├── config/
│   ├── database/
│   ├── infrastructure/redis/
│   └── modules/
│       ├── auth/
│       ├── feature-flags/
│       ├── health/
│       ├── notifications/
│       ├── permissions/
│       ├── sessions/
│       ├── storage/
│       └── users/
├── test/
├── Dockerfile
├── package.json
└── prisma.config.ts
```

Repository-level infrastructure:

```text
docker-compose.yml
Dockerfile                  # existing website image
apps/api/Dockerfile         # backend image
```

## 3. Database structure

Prisma is the executable backend identity source of truth.

Core tables:

- `users`
- `profiles`
- `user_settings`
- `auth_identities`
- `sessions`
- `verification_tokens`
- `password_reset_tokens`
- `roles`
- `permissions`
- `role_permissions`
- `user_roles`
- `feature_flags`
- `notifications`
- `stored_assets`
- `audit_logs`

Identity supports:

- UUID user IDs
- normalized unique email
- optional password hash for social-first accounts
- account status
- email verification status
- language, locale, country and timezone
- avatar and preferences
- created/updated/last-login timestamps
- multiple identities and device sessions

Seeded roles:

- Guest
- User
- Healthcare
- Advertiser
- Investor
- Moderator
- Administrator
- Super Administrator

The earlier `supabase/migrations` platform schemas were preserved. The new Prisma identity schema is deliberately isolated so no existing frontend or historical migration was removed.

## 4. API route map

Global REST prefix: `/api/v1`

### Authentication

- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `POST /api/v1/auth/sessions` — compatibility session endpoint
- `POST /api/v1/auth/refresh`
- `POST /api/v1/auth/logout`
- `POST /api/v1/auth/logout-all`
- `POST /api/v1/auth/email/verify`
- `POST /api/v1/auth/password/recovery`
- `POST /api/v1/auth/password/reset`
- `GET /api/v1/auth/social/providers`

### Users

- `GET /api/v1/users/me`
- `PATCH /api/v1/users/me`

### Sessions

- `GET /api/v1/sessions`
- `DELETE /api/v1/sessions/:id`

### Health and documentation

- `GET /health`
- `GET /health/live`
- `GET /docs`
- `GET /docs/openapi.json`

## 5. Authentication status

Implemented:

- Registration
- Email/password login
- bcrypt password hashing with configurable work factor
- short-lived JWT access tokens
- opaque refresh tokens
- refresh token hashes stored in PostgreSQL
- refresh token rotation
- reuse response that revokes active sessions
- current-device logout
- logout from all devices
- active-session listing
- device-specific session revocation
- email verification token lifecycle
- password recovery/reset token lifecycle
- JWT Passport strategy and guard
- Google, Apple and Facebook feature-flag preparation

Email delivery is intentionally provider-neutral. In non-production environments, verification/recovery tokens are returned for integration testing. Production suppresses them and requires the notification provider planned for Backend Pass 2.

## 6. Security status

Implemented:

- Helmet
- explicit CORS allowlist
- global DTO validation and unknown-property rejection
- request throttling with stricter authentication policies
- JWT validation against active server-side sessions
- password complexity rules
- hashed refresh, verification and reset tokens
- IP hashing in security/audit records
- request IDs
- consistent safe error envelopes
- structured API, error and database logs
- environment schema validation with minimum secret strength
- no committed credentials
- audit log preparation and identity audit events
- role and permission guards/decorators

Dependency audit:

- Critical: 0
- High: 0
- Moderate production advisories: 2

The remaining production advisory is in `js-yaml` through Nest Swagger. The current registry snapshot has no non-breaking patched release. Swagger is disabled by the production example configuration, and the affected YAML parser is not exposed to user-supplied YAML.

## 7. Docker status

Prepared:

- PostgreSQL 16 container
- Redis 7 container with persistence and health check
- backend multi-stage image
- existing frontend image
- startup dependency health gates
- automatic Prisma migration and seed command
- non-root backend runtime
- API container health check
- persistent named volumes

Command:

```bash
docker compose up --build
```

Local execution status: not run because Docker is not installed in this environment.

## 8. Health check status

`GET /health` reports:

- application status
- PostgreSQL status
- Redis status
- environment
- process uptime
- check timestamp

`GET /health/live` provides a lightweight container liveness check.

The health endpoint e2e test passed with database and Redis providers mocked at their infrastructure boundary. A live container health run remains required once Docker is available.

## 9. Swagger status

Runtime Swagger is implemented and generated from Nest decorators:

- path: `/docs`
- JSON: `/docs/openapi.json`
- bearer authentication scheme
- authentication endpoints
- user endpoints
- session endpoints
- health endpoints
- DTO schemas and validation constraints

The staging/development examples enable Swagger. The production example disables public Swagger by default.

## 10. Verification completed

- Backend TypeScript: passed
- Backend ESLint: passed
- Backend production build: passed
- Prisma schema validation: passed
- Prisma client generation: passed
- Unit tests: 4 passed
- Health e2e test: passed
- Frontend typecheck/lint/build/QA: passed
- Frontend routes and approved visual implementation remain unchanged

## Remaining tasks for Backend Pass 2

1. Run the stack on Docker or managed PostgreSQL/Redis and execute `prisma migrate deploy`.
2. Add database-backed authentication integration tests against an ephemeral PostgreSQL service.
3. Connect an email provider for verification, password recovery and security notices.
4. Add Google and Apple OAuth callback/token verification implementations.
5. Connect production object storage, malware scanning and signed upload/download URLs.
6. Add push notification and durable background-job workers.
7. Move rate-limit counters from process memory to distributed Redis storage.
8. Add MFA for administrators and high-risk operations.
9. Add account lockout, breached-password screening and bot protection.
10. Reconcile/migrate historical Supabase identity records if production data already exists.
11. Implement CRM, advertising, analytics, healthcare and Leia modules on the shared identity layer.
12. Add OpenTelemetry traces, centralized log shipping, metrics and alerting.
13. Add CI service containers, migration checks, API contract tests and container image scanning.
14. Configure managed secrets, TLS, WAF, database backups and disaster-recovery drills.
