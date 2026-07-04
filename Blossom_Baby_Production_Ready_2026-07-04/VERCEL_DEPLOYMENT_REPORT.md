# Vercel Deployment Report

Date: 2026-07-03

## Frontend deployment settings

- Root Directory: repository root (`FINAL_BLOSSOM_BABY_FULL_PROJECT`).
- Install Command: `npm install` or `npm ci`.
- Build Command: `npm run build`.
- Output Directory: `dist`.
- Framework: Vite.

`vercel.json` contains explicit rewrites for `/`, `/admin`, `/admin/*`, `/dashboard`, `/cms/*` and `/studio/*`, followed by the existing SPA fallback. Static assets retain their cache and security headers.

## Required frontend environment

- `VITE_SITE_URL` for the canonical production origin.
- `VITE_ADMIN_API_URL` for admin authentication and data APIs.
- `VITE_API_ORIGIN` as the general API origin and admin fallback.
- `VITE_GOOGLE_SITE_VERIFICATION` only when verification is issued.
- Analytics/social variables only for providers intentionally enabled by existing feature configuration.

Supabase credentials are not read directly by the admin frontend. Backend database, Redis, JWT, storage, email and provider secrets belong to the separate `apps/api` deployment and must never use `VITE_` names.

## Route validation

The production preview renders HomePage at `/`, `/en` and `/ru`; the tested public pages render their own components; admin routes render the existing admin login; legacy admin entry points redirect inside `/admin`.

If production shows Advertisers at `/` after this build, compare the Vercel deployment commit, Root Directory, Build Command and Output Directory against the values above. That result is not produced by the current route tree or generated `dist` artifact.

## Status

The repository is structurally ready for Vercel deployment. Backend-backed admin operations additionally require a deployed API and production credentials.
