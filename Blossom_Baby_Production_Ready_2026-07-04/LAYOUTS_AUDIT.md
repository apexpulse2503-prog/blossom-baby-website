# Layouts Audit

Date: 2026-07-03

## Public layout

`src/layouts/PublicLayout.tsx` is the public nested-route wrapper. It provides:

- locale validation;
- `TranslationProvider`;
- header and footer;
- `Outlet` for public pages;
- scroll and localized-anchor management;
- runtime SEO and analytics;
- Leia context and motion runtime;
- cookie notice.

An invalid locale delegates to the existing `LocaleRedirect` rather than rendering public content under an invalid prefix.

## Admin layout

There is no separate `AdminLayout` file. This is not a broken import: `AdminPlatformPage` contains its existing protected login, sidebar, header and content shell. Admin routes are mounted outside `PublicLayout`, so public navigation, analytics, SEO runtime and cookie UI do not wrap the admin platform.

## Result

Nested public rendering uses one `Outlet` and one `PublicLayout`. Admin rendering remains isolated. No missing layout dependency or wrapper loop was found.
