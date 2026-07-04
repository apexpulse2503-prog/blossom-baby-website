# Routes Audit

Date: 2026-07-03

## Runtime chain

`src/main.tsx` initializes locale resources and mounts `App` inside `BrowserRouter`. `src/App.tsx` wraps `AppRoutes` in the existing system error boundary. `src/routes/AppRoutes.tsx` is the sole React route tree.

## Root and localized home

- `/` has an explicit route to `LocaleRedirect`.
- `LocaleRedirect` selects a registered locale and produces `/{locale}`.
- `/:locale` renders `PublicLayout`.
- The index child of `/:locale` renders `HomePage`.
- No route, redirect or navigation helper maps `/` or `/:locale` to Advertisers.
- Advertisers is mapped only to `/:locale/advertisers`.

The reported production behavior where Advertisers appeared as the homepage is not reproducible from the current source or production build. In the verified build, `/`, `/en` and `/ru` render `.home-page`. Therefore a deployment showing Advertisers at those paths is not serving the current route artifact or current Vercel configuration. Exact external deployment drift cannot be identified without access to the affected Vercel deployment metadata.

## Public route mapping

| Route | Component |
| --- | --- |
| `/:locale` | `HomePage` |
| `/:locale/healthcare` | `HealthcarePage` |
| `/:locale/community` | `CommunityPage` |
| `/:locale/knowledge` | `KnowledgePage` |
| `/:locale/knowledge/:category/:slug` | `ArticlePage` |
| `/:locale/blog/:category/:slug` | `ArticlePage` |
| `/:locale/advertisers` | `AdvertisersPage` |
| `/:locale/investors` | `InvestorsPage` |
| `/:locale/contact` | `ContactPage` |
| `/:locale/leia` and Leia media routes | Existing Leia pages |
| Localized legal routes | `LegalPage` |
| Unknown localized route | `NotFoundPage` |

The source registry contains 24 base routes. Fifteen articles add 30 article URLs across Knowledge and Blog. Across 26 locales this produces 1,404 sitemap URLs.

## Admin routes

- `/admin/*` renders the existing `AdminPlatformPage`.
- `/dashboard` redirects to `/admin/dashboard`.
- `/cms/*` and `/studio/*` redirect to `/admin/pages`.
- Without an API origin, the existing login surface renders `Admin backend is not configured` instead of a 404.

## Result

No redirect loop, broken lazy import or public-to-advertiser misrouting was found. Root, public, legal, article and admin fallbacks are connected.
