# Production Preview Report

Date: 2026-07-04  
Preview origin: `http://127.0.0.1:4173`  
Result: **PASS**

## Validation method

- Built the production bundle with `npm run build`.
- Started the built application with `npm run preview -- --host 127.0.0.1`.
- Opened every route in a new isolated Chromium context.
- Blocked service workers and sent `Cache-Control: no-cache` / `Pragma: no-cache` during the final verification.
- Captured browser console errors, uncaught page errors, failed requests, the rendered H1, route-specific JavaScript chunks, final pathname, scroll position, and HTTP redirect chain.
- Captured both viewport and full-page screenshots for the requested public pages.

## Route results

| Requested route | HTTP | Final pathname | Rendered page evidence | Result |
| --- | ---: | --- | --- | --- |
| `/` | 200 | `/en` | `.home-page` = 1; H1: “Your family, held in one gentle ecosystem”; `HomePage-DQGvjqvx.js`; Advertisers heading absent | PASS |
| `/en` | 200 | `/en` | `.home-page` = 1; H1: “Your family, held in one gentle ecosystem”; `HomePage-DQGvjqvx.js`; Advertisers heading absent | PASS |
| `/ru` | 200 | `/ru` | `.home-page` = 1; H1: “Более спокойное будущее для каждой семьи”; `HomePage-DQGvjqvx.js`; Advertisers heading absent | PASS |
| `/en/advertisers` | 200 | `/en/advertisers` | H1: “Reach the Family Audience”; `AdvertisersPage-5-a0yIQL.js`; `.home-page` = 0 | PASS |
| `/en/investors` | 200 | `/en/investors` | H1: “The Future of Family Intelligence”; `InvestorsPage-U8A7LaQ4.js`; `.home-page` = 0 | PASS |
| `/en/community` | 200 | `/en/community` | H1: “Families Grow Stronger Together”; `CommunityPage-CWLirPhm.js`; `.home-page` = 0 | PASS |

There were zero HTTP redirects on all tested routes. The existing `LocaleRedirect` performs one intentional client-side locale normalization from `/` to `/en`; it does not redirect to Advertisers and does not form a loop.

## Homepage rendering chain

`src/main.tsx`  
→ `BrowserRouter`  
→ `src/App.tsx`  
→ `src/routes/AppRoutes.tsx`  
→ `/` renders `LocaleRedirect`  
→ `/en` renders `PublicLayout`  
→ locale index route renders `HomePage`  
→ `HomePage` renders `Hero` and lazy `HomeBelowFold`

The Advertisers component is connected only through the localized `advertisers` child route. It is not part of the root or locale-index import chain.

## Issue found and minimal repair

Routing was already resolving the root to `HomePage`. The misleading first screen was caused by the initial Family Early Access email input in `src/components/EarlyAccess.tsx` having `autoFocus`. When the lazy below-fold content mounted, the browser focused that input and automatically scrolled away from the Hero, making the root route appear to open on unrelated content.

The initial `autoFocus` attribute was removed. No route, layout, component hierarchy, or architecture was changed. After rebuilding, `/`, `/en`, and `/ru` all open at `scrollY = 0` on the Home Hero.

## Runtime integrity

- Console errors: **0**
- Uncaught page errors: **0**
- Failed network requests: **0**
- Hydration warnings: **0**
- HTTP redirect loops: **0**
- Cached route artifacts: **not observed**
- Root Advertisers rendering: **not observed**

Fresh no-cache contexts loaded only the current hashed page chunk for each route. The complete machine-readable result is in `artifacts/production-preview/evidence-final.json`.

## Screenshots

- [Homepage viewport](artifacts/production-preview/homepage-viewport.png)
- [Advertisers viewport](artifacts/production-preview/advertisers-viewport.png)
- [Investors viewport](artifacts/production-preview/investors-viewport.png)
- [Community viewport](artifacts/production-preview/community-viewport.png)
- [Homepage full page](artifacts/production-preview/homepage.png)
- [Advertisers full page](artifacts/production-preview/advertisers.png)
- [Investors full page](artifacts/production-preview/investors.png)
- [Community full page](artifacts/production-preview/community.png)

## Build validation

- `npm run typecheck`: **PASS**
- `npm run lint`: **PASS**
- `npm run build`: **PASS**
- `npm run qa:audit`: **PASS** (critical/high/medium/low findings: 0)
- Production preview route validation: **PASS**

Conclusion: the production preview proves that the root route renders `HomePage`, the Advertisers page is isolated to its own route, and no hydration, redirect-loop, failed-request, or stale-route-cache issue remains.
