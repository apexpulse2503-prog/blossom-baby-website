# Blossom Baby — Final Release Validation

Validation date: 2026-07-04  
Production preview: `http://127.0.0.1:4173`  
Release status: **BUILD AND ROUTE VALIDATION PASS WITH DOCUMENTED CONTENT/URL NOTES**

## Production validation

The release was rebuilt from source and served from the generated `dist/` directory with Vite production preview. Every route was tested in a separate Chromium context with service workers blocked and cache bypass headers enabled.

Commands completed successfully:

```bash
npm run validate
npm run preview -- --host 127.0.0.1
```

`npm run validate` includes typecheck, lint, production build, SEO generation, prerendering, and the project QA audit. The QA audit returned zero critical, high, medium, and low findings.

## Routes tested

| Requested URL | Final browser path | Rendered heading | Result |
| --- | --- | --- | --- |
| `/` | `/en` | Your family, held in one gentle ecosystem | PASS |
| `/en` | `/en` | Your family, held in one gentle ecosystem | PASS |
| `/ru` | `/ru` | Более спокойное будущее для каждой семьи | PASS |
| `/#/en` | `/en#/en` | Your family, held in one gentle ecosystem | Compatibility checked |
| `/#/ru` | `/en#/ru` | Your family, held in one gentle ecosystem | See hash-routing note |
| `/advertisers` | `/en/advertisers` | Reach the Family Audience | PASS |
| `/investors` | `/en/investors` | The Future of Family Intelligence | PASS |
| `/community` | `/en/community` | Families Grow Stronger Together | PASS |
| `/healthcare` | `/en/healthcare` | Trusted Support for Every Family | PASS |
| `/about-leia` | `/en/about-leia` | The Personality Behind the Blossom Baby Voice | PASS |

All requests returned HTTP 200. Across all tested routes:

- Console errors: **0**
- Uncaught page errors: **0**
- Failed requests: **0**
- HTTP redirect chains: **0**
- Initial scroll position: **0**
- Home route rendered the current `HomePage-DQGvjqvx.js` production chunk.
- Commercial and content routes rendered their own current hashed page chunks.

### Hash-routing note

The approved architecture uses `BrowserRouter`, not `HashRouter`. Therefore the canonical localized routes are `/en` and `/ru`. A fragment such as `/#/ru` is not interpreted as a locale route; the root is normalized to `/en` while `#/ru` remains an inert URL fragment. The direct `/ru` route was tested separately and renders the Russian homepage correctly. No routing architecture was changed.

### Visual validation note

The requested screens render without broken layout or missing media. The `/ru` screenshot also exposes several existing English fallback microcopy strings inside the Russian Hero, including a supporting experience line and a journey CTA. This validation pass did not alter localization content or architecture; the screenshot records the current release state exactly.

## Screenshots

- [Root homepage](artifacts/final-release/root.png)
- [English homepage](artifacts/final-release/en.png)
- [Russian homepage](artifacts/final-release/ru.png)
- [Hash EN compatibility](artifacts/final-release/hash-en.png)
- [Hash RU compatibility](artifacts/final-release/hash-ru.png)
- [Advertisers](artifacts/final-release/advertisers.png)
- [Investors](artifacts/final-release/investors.png)
- [Community](artifacts/final-release/community.png)
- [Healthcare](artifacts/final-release/healthcare.png)
- [About Leia](artifacts/final-release/about-leia.png)
- [Machine-readable browser evidence](artifacts/final-release/evidence.json)

## Production build size

- Output directory: `dist/`
- Files: **1,598**
- Exact output size: **38,077,104 bytes (36.31 MiB)**
- Filesystem allocation reported by `du`: **40 MiB**
- Main entry JavaScript: **194.36 kB / 64.06 kB gzip**
- Main CSS: **86.93 kB / 16.61 kB gzip**
- Home route chunk: **14.02 kB / 4.63 kB gzip**
- Home below-fold chunk: **197.76 kB / 37.11 kB gzip**
- Generated localized sitemap URLs: **1,404**
- Generated localized HTML SEO shells: **1,404**

## Deployment instructions

### Vercel

1. Extract the release ZIP or push its contents to GitHub.
2. Import the repository into Vercel.
3. Use the repository root as the project root.
4. Framework preset: **Vite**.
5. Install command: `npm install` or `npm ci`.
6. Build command: `npm run build`.
7. Output directory: `dist`.
8. Add production environment variables from `.env.example` / `.env.production.example` in Vercel Project Settings.
9. Deploy. The checked-in `vercel.json` provides SPA rewrites, immutable asset caching, and production security headers.
10. After deployment, verify `/`, `/en`, `/ru`, `/en/advertisers`, `/en/investors`, `/en/community`, `/en/healthcare`, and `/en/about-leia` on the final domain.

### GitHub

1. Extract the release ZIP.
2. Initialize or connect the repository.
3. Commit the source files. `node_modules/`, generated `dist/`, local `.env` files, logs, and editor files are intentionally excluded by `.gitignore`.
4. Do not commit real secrets. Configure them in the deployment provider.

### Static hosting alternative

Run `npm run build`, publish `dist/`, and configure all non-file requests to fall back to `/index.html`. Preserve the cache and security-header behavior documented in `vercel.json`.

## Release artifact

Final source artifact: `Blossom_Baby_Final_Release_2026-07-04_SOURCE.zip`

- Archive size: approximately **41 MiB**
- Files and directories recorded: **1,238**
- Archive integrity: **PASS** (`unzip -t`)
- Excluded dependency/build/Git/archive paths found inside ZIP: **0**

The final ZIP contains the deployable project source, configuration, reports, and screenshot evidence. Dependency folders, Git metadata, generated build output, local environment files, temporary files, and previous ZIP archives are excluded. Vercel recreates `dist/` with `npm run build`.
