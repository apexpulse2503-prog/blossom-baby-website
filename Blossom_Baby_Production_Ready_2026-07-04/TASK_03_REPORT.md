# TASK 03 — Global Localization System Report

## 1. Localization architecture map

```text
main.tsx
  ├─ detects locale: saved preference → browser language → English
  ├─ loads the selected catalog and English fallback
  └─ initializes the translation runtime
       ↓
AppRoutes
  ├─ redirects legacy unlocalized URLs
  └─ /:locale/*
       ↓
PublicLayout
  └─ TranslationProvider
       ├─ LocalizationContext: locale, language list, t(), setLocale()
       ├─ document language and localized metadata
       ├─ Header / LanguageSwitcher
       ├─ routed page content
       └─ Footer / LanguageSwitcher
```

The implementation has one global locale state and one translation runtime. Header, footer, pages, forms, legal content, validation copy, errors, FAQs, and metadata all read from the same locale catalog.

Language persistence uses local storage. Selecting a language preserves the current destination where possible and reloads the localized route so module-level content collections are rebuilt from the selected catalog.

The `TranslationRepository` interface separates catalog access from React components and prepares the localization layer for a future CMS-backed repository.

## 2. Translation file structure

```text
src/
  localization/
    config.ts
    detection.ts
    persistence.ts
    path.ts
    resources.ts
    runtime.ts
    types.ts
    LocalizationContext.ts
    TranslationProvider.tsx
    TranslationRepository.ts
    LanguageSwitcher.tsx
    LocalizedLink.tsx
    LocalizedAnchors.tsx
    useLocalization.ts
  translations/
    en/
      index.ts
      messages.ts
    ua/
      index.ts
      messages.ts
    ru/
      index.ts
      messages.ts
    pl/
      index.ts
      messages.ts
    de/
      index.ts
      messages.ts
    es/
      index.ts
      messages.ts
  seo/
    localizedMetadata.ts
    README.md
```

Each locale currently contains the same 797 translation keys. Catalogs are loaded on demand, while English is retained as the fallback catalog.

Translation keys use content domains such as `navigation`, `hero`, `vision`, `problem`, `ecosystem`, `leia`, `healthcare`, `community`, `advertisers`, `investors`, `knowledge`, `faq`, `contact`, `footer`, `legal`, `forms`, `errors`, and `seo`. Keys are content-oriented rather than tied to a component tree.

## 3. Supported languages

| Code | Language |
| --- | --- |
| `en` | English |
| `ua` | Ukrainian |
| `ru` | Russian |
| `pl` | Polish |
| `de` | German |
| `es` | Spanish |

English is the fallback language.

Future languages are not hard-limited. Adding a language requires a language definition, a resource loader, and a matching translation folder; existing page components do not need to be rewritten. The configuration already records the planned French, Italian, Portuguese, Romanian, Turkish, Arabic, Japanese, Korean, and Chinese expansion.

## 4. Language routing structure

All public routes are available below every supported locale:

```text
/:locale
/:locale/healthcare
/:locale/community
/:locale/advertisers
/:locale/investors
/:locale/knowledge
/:locale/contact
/:locale/privacy
/:locale/terms
/:locale/cookies
/:locale/gdpr
/:locale/healthcare-disclaimer
/:locale/advertising-policy
/:locale/blog
/:locale/press
/:locale/careers
/:locale/*
```

Examples:

```text
/en
/ua/healthcare
/pl/community
/de/contact
/es/privacy
```

Legacy unlocalized destinations such as `/healthcare` are preserved through locale-aware redirects. Detection priority for those URLs is:

1. Saved preference
2. Browser language
3. English

The locale segment in an already-localized URL remains authoritative.

## 5. Removed hardcoded content summary

- Migrated visible navigation, buttons, headings, descriptions, labels, cards, statistics, forms, consent text, states, FAQs, footer content, page placeholders, legal content, and 404 content into translation catalogs.
- Migrated localized page titles, descriptions, Open Graph fields, and Twitter metadata.
- Added localized brand-safe values so “Blossom Baby” and “Leia” remain unchanged across languages.
- Added locale-aware link handling for existing internal destinations without changing the approved page architecture.
- Retained only non-translatable implementation constants in source, including route paths, asset URLs, color tokens, dates, and the visual brand initial.
- Preserved all existing images, sections, animations, visual styling, content hierarchy, and responsive rules.

The six non-English catalogs were generated as complete architectural catalogs. Native-speaker editorial review is still required before production publication, especially for medical and legal wording.

## SEO localization preparation

`localizedMetadata.ts` prepares localized titles, descriptions, canonical paths, Open Graph data, and alternate-language records. Runtime metadata is localized for the active page shell.

Full canonical tags, rendered `hreflang` tags, and localized sitemap generation remain intentionally unimplemented because this phase requested preparation only.

## Verification

- TypeScript typecheck passed.
- ESLint passed.
- Production Vite build passed.
- Direct locale and nested route checks returned the application successfully.
- Browser verification confirmed localized document language, metadata, and visible content.
- Desktop and mobile visual checks preserved the existing visual system.

Long translations can expose narrow-screen overflow in some pre-existing fixed-width content arrangements. No layout geometry was changed in this architecture-only phase; this should receive targeted responsive content QA after approved translations are finalized.

## 6. Remaining tasks for Phase 3 — Forms & Contacts

- Connect Early Access, contact, advertiser, healthcare, investor, press, and newsletter forms to approved backend destinations.
- Define real contact routing without inventing email addresses.
- Add server-side validation and map backend error codes to localized messages.
- Implement localized submission, retry, loading, success, and failure states against real services.
- Add consent storage, policy-version tracking, and approved legal copy.
- Add spam protection, rate limiting, abuse monitoring, and secure server-side handling.
- Connect CRM or ticketing workflows for each contact category.
- Add localized transactional email templates.
- Add privacy-safe form analytics and conversion tracking.
- Complete native-speaker, legal, and medical review for all six catalogs.
