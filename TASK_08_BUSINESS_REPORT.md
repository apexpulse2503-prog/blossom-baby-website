# TASK_08 — Business Intelligence, CRM, Lead Management & Analytics Foundation

## Scope and preservation

TASK_08 was implemented as an infrastructure-only enhancement. No route, navigation
item, page, section, image, animation, color, typography, spacing system or approved
layout was removed or redesigned. Existing form success states were preserved; no new
visible dashboard or public UI was introduced.

## 1. CRM modules created

### Unified lead model

The canonical lead model is in `src/crm/types.ts` and supports:

- all 14 requested lead types;
- full name, email, phone, country and language;
- referral source and all five UTM parameters;
- anonymous visitor and session correlation IDs;
- device, operating system, browser and landing page;
- submission time, score, lifecycle stage and pipeline stage;
- tags, consent evidence, source form and extensible attributes.

`src/crm/visitorContext.ts` automatically captures browser context, landing page,
locale, referral source, UTM values and recognizes direct, Google, Instagram, TikTok,
YouTube, Telegram, Facebook, LinkedIn, referral, email-campaign and QR-code traffic.

### Lead persistence boundary

- `src/crm/repository.ts` provides a server API repository and a no-persistence
  development fallback.
- `src/crm/service.ts` enriches every submission, calculates its score, creates the
  lead, creates its specialized profile and records form activity.
- `src/api/contracts.ts` defines the future backend/admin API contract.
- `.env.example` documents the two public endpoint variables without inventing
  credentials.

### Specialized CRM databases

Typed profile models and SQL tables were created for:

- Early Access;
- healthcare providers and organizations;
- advertisers and brands;
- investors;
- newsletter subscribers.

The production schema is in
`supabase/migrations/202606250001_business_intelligence_foundation.sql`.

### Existing forms connected

| Existing form | Lead classification |
| --- | --- |
| Early Access | Early Access, Parent, Pregnant Woman, Healthcare Professional or Partner |
| Advertiser media-kit request | Advertiser |
| Contact | Parent/General, Healthcare Professional, Advertiser, Investor or Media |
| Newsletter | Newsletter Subscriber |
| Ask Leia | Future Premium User |

No existing form markup or visual hierarchy was replaced.

## 2. Analytics modules created

- `src/analytics/types.ts`: first-party event taxonomy.
- `src/analytics/queue.ts`: consent-aware, batched background queue.
- `src/analytics/transport.ts`: Beacon/fetch API delivery with a disabled local
  fallback.
- `src/analytics/GlobalAnalytics.tsx`: global behavior collection.
- `src/analytics/useFormTracking.ts`: form-start and form-submit measurement.
- `src/analytics/dashboard.ts`: dashboard query and response contract.
- `src/analytics/vendors.ts`: lazy adapter registry for GA4, GTM, Google Ads, Meta,
  TikTok, LinkedIn, Pinterest and future platforms.
- `src/media/analytics.ts`: Leia media events bridged into global analytics.

Analytics is gated by the existing consent system. No tracking vendor is enabled and
no third-party script is downloaded until a real configuration and consent-aware
adapter are supplied.

## 3. Lead pipelines

The shared pipeline is:

1. New
2. Verified
3. Contacted
4. Qualified
5. Negotiation
6. Approved
7. Rejected
8. Waiting
9. Converted
10. Archived

Each lead also has lifecycle stage, score, tags and append-only activity history.
Activity types include form submitted, email sent, newsletter joined, page visited,
download, video viewed, meeting, status changed and note.

## 4. Dashboard structure

The dashboard foundation supports:

- visitors, sessions, page views, leads, qualified leads and conversions;
- today/week/month date ranges;
- conversion rate, bounce rate, average session duration and returning visitors;
- country, language, traffic-source, landing-page and content dimensions;
- popular pages, articles and videos;
- article, video, podcast, FAQ, Knowledge Center and download engagement;
- form starts, submissions and completion rates.

Secure internal modules are registered for CRM, Analytics, Forms, Newsletter,
Healthcare, Advertisers, Investors, Users, Media, SEO, Languages and Audit.
No public admin route was added because TASK_08 forbids navigation and UI changes.

## 5. Tracking events

Implemented or prepared events:

- Page View and navigation flow;
- CTA Click and Button Click;
- Video Started and Video Finished;
- Article Read and Podcast Play;
- FAQ View and Knowledge Center Usage;
- Newsletter Signup;
- Form Started and Form Submitted;
- Social Click;
- Download;
- Language Changed;
- Scroll Depth;
- Exit Page;
- Session Duration;
- Repeat Visit;
- Conversion.

Anonymous and session IDs connect consented pre-conversion analytics to a later CRM
lead without requiring personal data in the analytics stream.

## 6. Future integrations

Typed, disabled-by-default adapters exist for:

- HubSpot;
- Salesforce;
- Mailchimp;
- Brevo;
- Google Sheets;
- Notion;
- Zapier;
- Make.

Analytics adapters cover GA4, Google Tag Manager, Google Ads, Meta Pixel, TikTok
Pixel, LinkedIn Insight Tag and Pinterest Tag. Google Search Console is represented
as a dashboard data source rather than a browser tracking script.

Email automation rules are prepared for welcome, Early Access, healthcare,
advertiser, investor, newsletter and internal lead-alert flows.

Exports are prepared for CSV, Excel, PDF and JSON/CRM API delivery. The included CSV
serializer protects spreadsheet exports from formula injection.

## 7. Security status

Implemented foundation:

- role-based access contracts and deny-by-default permission matrix;
- separate roles for administrators, analysts, sales, healthcare, marketing,
  editors and support;
- row-level security enabled on every business table;
- no anonymous database policies;
- encrypted-field and deterministic-hash schema design for personal data;
- spam, bot and rate-limit interfaces and policy thresholds;
- admin MFA/session policy;
- audit-log schema and export auditing requirements;
- secret-manager boundary for all integrations;
- consent-aware analytics;
- expiring signed-export policy.

Deployment work still required:

- deploy the server-owned CRM and analytics endpoints;
- provide an application encryption key and implement encryption in the endpoint;
- connect a production bot provider and distributed rate limiter;
- connect authentication/MFA and enforce the RBAC matrix server-side;
- configure retention, deletion and data-subject workflows;
- apply the SQL migration to the selected production database.

## 8. Business readiness score

**Foundation readiness: 84/100**

The website now has a coherent CRM, analytics, pipeline, dashboard, security,
automation, export and integration architecture, and all existing forms are wired to
it. It is not presented as fully production-operational until persistent endpoints,
credentials, encryption, authentication, vendor accounts and database deployment are
configured. The browser therefore uses a volatile development repository when
`VITE_CRM_API_URL` is absent, and analytics delivery is a no-op when
`VITE_ANALYTICS_API_URL` is absent.

## Verification

- TypeScript typecheck: passed.
- ESLint: passed.
- Production Vite build: passed.
- Localized sitemap generation: 132 URLs.
- Localized SEO prerender generation: 144 HTML shells.
- Existing forms audited: 5/5 connected.
- Public visual architecture changed: none.
