# Blossom Baby production deployment

## 1. Production origin

Choose one canonical HTTPS origin (recommended: `https://www.<domain>`) and set it consistently in `VITE_SITE_URL`, `SITE_URL` and `FRONTEND_URL`. Set `APP_URL` and `API_URL` to the API origin. The build uses the configured origin for canonical, hreflang, Open Graph, robots and sitemap output; no secret belongs in a `VITE_*` variable.

## 2. DNS and TLS

- [ ] Add the hosting provider's verified `A` record for the apex host.
- [ ] Add `AAAA` only when the provider supplies an IPv6 target.
- [ ] Add the provider's `CNAME` for `www`.
- [ ] Choose apex or `www` as canonical and configure a permanent redirect from the other.
- [ ] Add API `CNAME`/target separately when the API is hosted independently.
- [ ] Verify DNS ownership records required by hosting and email providers.
- [ ] Wait for managed TLS issuance, then enforce HTTP to HTTPS redirects.
- [ ] Verify certificate renewal and expiry monitoring.
- [ ] Submit HSTS preload only after every subdomain is permanently HTTPS-ready.

Do not copy example IP addresses: DNS targets must come from the selected provider.

## 3. Build and deploy

Frontend: install with `npm ci`, run `npm run validate`, deploy `dist`. Vercel reads `vercel.json`; Netlify reads `public/_headers` and must use an SPA fallback to `/index.html` while serving real static files first.

API: configure `apps/api/config/.env.production.example` in a secret manager, run `npm --prefix apps/api run prisma:migrate:deploy`, `npm --prefix apps/api run build`, then start `apps/api/dist/main.js`. Keep Swagger disabled in production unless access is restricted.

Canonical form endpoints are versioned:

- `POST /api/v1/forms/early-access`
- `POST /api/v1/forms/contact`
- `POST /api/v1/forms/advertisers` (`advertiser` remains a compatibility alias)
- `POST /api/v1/forms/investors` (`investor` remains a compatibility alias)
- `POST /api/v1/forms/healthcare`

They persist through the existing repository, create audit events, enqueue confirmation/internal email, and retain UTM, locale, consent and request context. Rate limiting is active; `honeypot` must stay empty and `captchaToken` is required only when `RECAPTCHA_REQUIRED=true`.

## 4. Provider activation order

1. Deploy with production forms, analytics and social links disabled.
2. Connect database/Redis and verify API health and migrations.
3. Configure Resend, SendGrid or SMTP secrets and verify sender-domain DNS.
4. Test form confirmation and internal notifications.
5. Configure analytics IDs, approve consent/legal behavior, then enable analytics.
6. Enable production forms only after end-to-end CRM delivery and rollback tests pass.

## 5. Security checklist

- [ ] HTTPS-only redirects, HSTS, CSP, frame denial, MIME sniffing prevention and referrer/permissions policies verified in production responses.
- [ ] CSP provider allow-list matches only enabled analytics vendors.
- [ ] No mixed content, insecure media, secret in client bundles or unrestricted CORS origin.
- [ ] Database, Redis, CRM, webhook, email and CAPTCHA secrets exist only in the provider secret manager.
- [ ] Webhook signatures, sender domains, rate limits, honeypot and CAPTCHA policy tested.
- [ ] Backups, audit-log retention, least-privilege admin access and credential rotation confirmed.

## 6. Release and rollback

- [ ] Record commit SHA, release ID, migration version and current provider configuration.
- [ ] Create/verify a database backup before migrations.
- [ ] Run lint, typecheck, build, QA audit and backend validation.
- [ ] Smoke-test all locales, forms, sitemap, robots, manifest and social metadata.
- [ ] Keep the previous immutable frontend deployment available.
- [ ] For rollback, disable feature flags, restore the prior frontend deployment, roll back API only if schema compatibility is preserved, and restore data only from an approved backup procedure.
- [ ] Re-run health, form, email and analytics consent checks after rollback.
