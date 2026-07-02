# International SEO foundation

`SEOManager` is the single runtime source for route metadata, canonical URLs,
hreflang links, social previews, robots directives, and JSON-LD.

## Production configuration

- Set `VITE_SITE_URL` for runtime canonical and social URLs.
- Set `SITE_URL` when running `npm run seo:generate`.
- Set `VITE_GOOGLE_SITE_VERIFICATION` after the Search Console property exists.
- Register an analytics adapter only after the required analytics consent.

## Content expansion

- Add route metadata to `routeSeo.ts`.
- Add articles to the content registry and `scripts/seo-content.json`.
- The build regenerates `public/sitemap.xml` and `public/robots.txt`.
- `schema.ts` contains article, event, review, FAQ, breadcrumb, contact,
  healthcare, organization, website, and webpage builders.
- `SeoImage` supports responsive AVIF/WebP sources without changing current
  images.
