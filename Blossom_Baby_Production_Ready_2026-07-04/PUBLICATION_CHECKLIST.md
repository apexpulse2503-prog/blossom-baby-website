# Blossom Baby publication checklist

## Pre-launch package status

- [x] Public routes, 26-locale routing, canonical, hreflang and sitemap generation are present.
- [x] Family Early Access and Advertiser Waitlist provide validation, loading, success and CRM-ready payloads.
- [x] Contact pathways cover Family, Healthcare, Advertising, Partners, Investors and Press.
- [x] Canonical Leia portrait, business and hero assets are connected through `mediaRegistry`.
- [x] Missing video/audio uses branded Preview or Coming Soon presentation instead of broken media.
- [x] Advertising inventory and internal CRM preview avoid invented partner or performance data.

## Domain and deployment

- [ ] Final domain and preferred `www`/apex hostname approved.
- [ ] Vercel or Netlify production project connected to the correct repository and branch.
- [ ] DNS records configured and propagation confirmed.
- [ ] HTTPS certificate active; HTTP and alternate hostname redirect correctly.
- [ ] Build command is `npm run build`; output directory is `dist`.
- [ ] Production environment variables match `.env.example` and contain no client-side secrets.
- [ ] DNS `A`, optional provider-issued `AAAA`, `www` `CNAME`, canonical-host redirect and API host are verified.
- [ ] `DEPLOYMENT.md` release and rollback records are completed for the release commit.

## APIs, forms and analytics

- [ ] CRM/API endpoint approved before setting `VITE_FEATURE_PRODUCTION_FORMS=true`.
- [ ] Early Access, Contact, Advertiser, Healthcare, Investor and Partner submissions tested with dedicated records.
- [ ] Validation, loading, success, error, retry and duplicate handling checked.
- [ ] Test records removed and retention/deletion workflow confirmed.
- [ ] Analytics remains disabled until endpoint, ID, legal basis and consent behavior are approved.
- [ ] Production analytics events verified without collecting sensitive medical or family data.
- [ ] GA4/GTM/Meta/LinkedIn/X remain disabled until their IDs, consent category and CSP destination are approved.
- [ ] Resend, SendGrid or SMTP sender domain is verified and all confirmation/internal templates are delivered.
- [ ] Form rate limit, honeypot and optional reCAPTCHA rejection paths are tested.
- [ ] Configure `VITE_CRM_API_URL` and confirm the production API contract before enabling form delivery.
- [ ] Configure `VITE_ANALYTICS_MODE` and `VITE_ANALYTICS_ID` only after consent behavior is approved.
- [ ] Configure `VITE_LEIA_API_URL` only after Leia safety, retention and escalation behavior is approved.

## Legal and trust

- [ ] Privacy Policy and Terms approved for the operating entity and jurisdictions.
- [ ] Cookie/consent behavior legally reviewed.
- [ ] Healthcare disclaimer and escalation language reviewed by qualified counsel/professionals.
- [ ] Advertising policy, sponsored-content labels and claims substantiation approved.
- [ ] Children’s privacy, safeguarding, age assurance and parental consent reviewed.
- [ ] Company identity, public contact details and investment wording verified.

## Social and media

- [ ] `VITE_FEATURE_SOCIAL_LINKS=true` only after every enabled URL is an official HTTPS profile.
- [ ] Instagram, TikTok, YouTube, Telegram, Facebook and LinkedIn destinations tested.
- [ ] Hero and section imagery is licensed and consent-cleared.
- [ ] Leia videos, shorts, podcast audio and thumbnails replaced with approved production files where applicable.
- [ ] Community and healthcare media has releases and editorial approval.
- [ ] Missing media still displays a local Preview/Coming Soon fallback without broken UI.
- [ ] Replace Preview video posters with licensed Vision, Leia, Product, Family, Healthcare and Investor media.
- [ ] Confirm the canonical Leia identity remains unchanged in every future generated or photographed asset.
- [ ] Review Home, Leia, Advertisers, Healthcare and Community social previews on target platforms.

## SEO and localization

- [ ] `VITE_SITE_URL`/`SITE_URL` use the final HTTPS production origin.
- [ ] `/robots.txt` references the production sitemap.
- [ ] `/sitemap.xml` contains 1404 localized URLs on the production domain.
- [ ] Canonical, hreflang, OpenGraph and Twitter URLs use the production domain.
- [ ] Search-engine verification token configured if required.
- [ ] EN, UK, RU, PL, DE and ES routes reviewed; Arabic and Hebrew direction checked.
- [ ] Language switching preserves the current route and no raw translation keys appear.

## Final QA

- [ ] Run `npm run lint`.
- [ ] Run `npm run typecheck`.
- [ ] Run `npm run build`.
- [ ] Run `npm run qa:audit`.
- [ ] Run `npm run preview` and test `/en`, `/uk`, `/ru`, `/pl`, `/de`, `/es`.
- [ ] Test 320, 390, 430, 768 and 1440 px without overflow or clipped controls.
- [ ] Confirm no browser console errors, broken links, broken media or hydration warnings.
- [ ] Confirm production forms, analytics and social links match their feature flags.
- [ ] Run final mobile and desktop Lighthouse checks.
- [ ] Complete a final browser walkthrough before DNS cutover.
- [ ] Provision the first Super Administrator through the controlled identity procedure; verify MFA/session expiry and every admin role.
- [ ] Verify `/admin` cannot expose data without a valid JWT and that every mutation creates an audit event.
- [ ] Exercise CMS draft/review/publish/archive, media upload, CRM assignment, translation edit, backup request and system-health permissions.
- [ ] Verify Family and Advertiser submissions in the real CRM, including locale, country, UTM, source and consent.
- [ ] Confirm every enabled social URL, contact address and company identity is final.

Publication is blocked until every applicable legal, domain, integration and production-data item above is checked.

RC3 automated baseline completed on 2026-07-01: validate PASS, API 40/40 suites PASS, 1404/1404 routes PASS, Lighthouse mobile 90/97/100/100 and desktop 99/97/100/100. These results must be repeated on the final production origin.
