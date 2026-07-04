# Pages Audit

Date: 2026-07-03

## Inventory

The project contains 20 public/system page modules in `src/pages` and one admin page in `src/pages/admin`.

Public and system pages:

- `HomePage`
- `HealthcarePage`
- `CommunityPage`
- `KnowledgePage`
- `ArticlePage`
- `AdvertisersPage`
- `InvestorsPage`
- `ContactPage`
- `LeiaHubPage`
- `LeiaVideosPage`
- `LeiaShortsPage`
- `LeiaPodcastPage`
- `LeiaArticlesPage`
- `LeiaTimelinePage`
- `AskLeiaPage`
- `AboutLeiaPage`
- `LegalPage`
- `PlaceholderPage`
- `NotFoundPage`
- `SystemErrorPage`

Admin page:

- `src/pages/admin/AdminPlatformPage.tsx`

## Import and rendering status

- Routed pages use default exports compatible with the lazy imports in `AppRoutes.tsx`.
- `HomePage` synchronously renders `Hero` and lazily loads `HomeBelowFold`.
- Article routes share `ArticlePage` and resolve content through the existing article registry.
- Six legal documents share `LegalPage`.
- Blog, Press and Careers list routes deliberately use the existing `PlaceholderPage`; they are connected routes, not dead imports.
- `SystemErrorPage` is connected through `SystemErrorBoundary` in `App.tsx`.
- `NotFoundPage` is connected as the localized wildcard.

## Result

No missing page export, failed lazy import, duplicate homepage mapping or page-to-route mismatch was found.
