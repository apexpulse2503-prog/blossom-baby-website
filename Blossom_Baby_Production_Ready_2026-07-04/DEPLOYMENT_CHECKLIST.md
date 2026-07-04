# RC1 deployment checklist

- [ ] Final legal entity, domain, `www` policy and contact addresses approved.
- [ ] DNS A/AAAA/CNAME and email SPF/DKIM records applied and verified.
- [ ] Managed TLS active; HTTP and alternate host redirect permanently.
- [ ] Development, staging and production environments use isolated databases, Redis, storage and secrets.
- [ ] Production env values copied from `.env.production.example` and API template.
- [ ] Database backup completed; Prisma migrations applied with `prisma migrate deploy`.
- [ ] Resend, SendGrid or SMTP sender verified; welcome, confirmation, reset and admin email paths tested.
- [ ] CRM webhooks, reCAPTCHA policy, rate limits and CSV export tested.
- [ ] First Super Administrator provisioned; MFA, RBAC, expiry and revocation tested.
- [ ] Run the reference permission seed, then invoke `admin:create-super` once with explicit confirmation; rotate the bootstrap password.
- [ ] Configure a scheduler for the guarded CMS publishing runner and verify revision history, autosave and lock expiry.
- [ ] Analytics IDs configured only after consent/legal approval; every provider checked in consent-denied and consent-granted states.
- [ ] Official social URLs enabled only after every link is verified.
- [ ] Final video, screenshot, press, brand and investor assets uploaded and rights-cleared.
- [ ] Run frontend `npm run validate` and backend `npm run validate`.
- [ ] Verify `/admin`, `/en`, `/uk`, `/ru`, `/pl`, `/de`, `/es`, `/ar`, `/he`, error/offline pages and critical forms.
- [ ] Verify robots, sitemap, manifest, service worker, favicons, canonical, hreflang, OpenGraph, Twitter and JSON-LD on production origin.
- [ ] Run mobile/desktop Lighthouse and final browser/network/console walkthrough.
- [ ] Record release ID, commit SHA, migration version, rollback owner and previous immutable deployment.

## RC3 gate

- [x] Frontend and API lint/typecheck/build pass; 40 test suites and 53 tests pass.
- [x] Prisma schema validates; frontend and API production dependency audits report zero vulnerabilities.
- [x] 1404/1404 localized sitemap URLs respond successfully in production preview.
- [x] Production ENV validation rejects localhost and validates credentials by selected provider.
- [ ] Deployment remains blocked until all unchecked organization-owned items above are completed.
