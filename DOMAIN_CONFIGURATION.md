# Domain and DNS configuration

## Canonical origins

Approve one frontend origin, preferably `https://www.<domain>`, and one API origin such as `https://api.<domain>`. Set `VITE_SITE_URL`, `SITE_URL`, `FRONTEND_URL`, `APP_URL`, `API_URL`, `VITE_API_ORIGIN`, `VITE_ADMIN_API_URL` and CORS origins consistently. Do not include trailing slashes.

## DNS template

| Host | Record | Value |
| --- | --- | --- |
| apex | A | hosting-provider supplied IPv4 target |
| apex | AAAA | only the provider-supplied IPv6 target |
| www | CNAME | frontend hosting target |
| api | CNAME/A | API hosting target |
| media/CDN | CNAME | approved storage/CDN target |
| email | TXT/CNAME | provider SPF, DKIM and verification records |

Never copy example IP addresses. Configure a permanent redirect from the non-canonical frontend host. Enable managed TLS, certificate renewal monitoring and HTTP-to-HTTPS redirects before enabling HSTS preload.

After DNS cutover verify canonical, hreflang, OG URLs, robots sitemap directive, every sitemap URL, API CORS, admin login, storage/CDN paths and email sender authentication.

RC3 production validation rejects localhost/loopback origins for staging and production. Keep the canonical frontend, API, admin, storage and email origins explicit; provider defaults must never decide a public hostname.
