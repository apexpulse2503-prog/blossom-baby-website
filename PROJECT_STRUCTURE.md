# Blossom Baby Project Structure

This archive contains the current final source state of the Blossom Baby platform. Dependency folders and generated build output are intentionally excluded from the ZIP because they are reproducible from the lockfiles and source; no application source, migration, configuration template, script, infrastructure asset or report is excluded.

## Root folders

| Path | Purpose |
| --- | --- |
| `src/` | React/Vite frontend: routes, pages, components, CMS-facing content, localization, SEO, analytics and feature modules. |
| `apps/api/` | NestJS API, worker, Prisma schema/migrations/seeds, API modules, operational scripts and API tests. |
| `public/` | Static assets, robots and sitemap sources. |
| `infrastructure/` | Deployment, monitoring, recovery, scaling and launch runbooks. |
| `scripts/` | Frontend build, SEO, localization and QA utilities. |
| `supabase/` | Existing Supabase migration assets used by the frontend integration layer. |
| `TASK*.md` / `BACKEND_API_CONTRACT.md` | Delivery, certification and API documentation. |

## Entry locations

- Frontend entry directory: `.`
- Frontend application source: `src/`
- Backend entry directory: `apps/api/`
- Backend application source: `apps/api/src/`
- Backend Prisma/database source: `apps/api/prisma/`
- Admin capabilities: protected backend modules under `apps/api/src/modules/` (settings, forms, translations, legal, contacts, operations, monetization) plus frontend admin-oriented source under `src/admin/`.

## Primary commands

```sh
# Frontend
npm install
npm run dev

# Backend
npm --prefix apps/api install
npm --prefix apps/api run prisma:generate
npm --prefix apps/api run start:dev

# Full local Docker stack
docker compose up --build
```

See [RUN_LOCAL.md](RUN_LOCAL.md) and [ENVIRONMENT_SETUP.md](ENVIRONMENT_SETUP.md) for the complete macOS workflow and environment requirements.
