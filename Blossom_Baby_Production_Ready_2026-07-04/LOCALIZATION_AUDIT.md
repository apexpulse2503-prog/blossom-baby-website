# Localization Audit

Date: 2026-07-03

## Registry

Twenty-six canonical locales are discovered dynamically from translation manifests:

`en, uk, ru, pl, de, es, fr, it, pt, ro, tr, nl, sv, no, da, fi, cs, sk, hu, el, he, ar, hi, ja, ko, zh`.

`uk` is the canonical Ukrainian URL. `ua` remains a compatibility alias through the Ukrainian manifest and is normalized to `uk`; the compatibility translation directory is preserved.

## Runtime

- Locale detection order: URL, saved locale, browser locale, English fallback.
- `main.tsx` loads the active dictionary and English fallback before rendering React.
- `TranslationProvider` updates `document.lang`, `document.dir` and saved locale.
- Arabic and Hebrew manifests use RTL direction; other registered locales use LTR.
- `LocalizedLink`, localized anchors and path helpers preserve the current locale.
- `LanguageSwitcher` reads the dynamic manifest registry and exposes all 26 locales.

## Route behavior

- `/` resolves to a valid locale home.
- `/:locale` renders HomePage.
- Unlocalized public paths are normalized to the detected locale.
- Switching locale preserves the non-locale path, query and hash.

## Result

The localization architecture is connected to routing and supports 26 canonical locales with English fallback. No locale redirect loop or unsupported canonical locale was found.
