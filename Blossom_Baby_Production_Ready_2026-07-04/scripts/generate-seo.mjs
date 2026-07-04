import fs from 'node:fs';
import path from 'node:path';
import { loadLocaleRegistry, loadRouteRegistry } from './registry.mjs';

const root = process.cwd();
const publicDirectory = path.join(root, 'public');
const siteUrl = (process.env.SITE_URL || process.env.VITE_SITE_URL || 'https://blossombaby.com').replace(/\/$/, '');
const locales = loadLocaleRegistry(root).map(({ code, hreflang }) => ({
  route: code,
  hreflang,
}));
const publicRoutes = loadRouteRegistry(root).map(({ path: routePath }) => routePath);

const contentRegistry = JSON.parse(
  fs.readFileSync(path.join(root, 'scripts/seo-content.json'), 'utf8'),
);
const articleRoutes = contentRegistry.articles.flatMap((article) => [
  `/knowledge/${article.category}/${article.slug}`,
  `/blog/${article.category}/${article.slug}`,
]);
const routes = [...publicRoutes, ...articleRoutes];
const updated = new Date().toISOString().slice(0, 10);

const escapeXml = (value) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');

const urlEntries = routes.flatMap((route) =>
  locales.map((locale) => {
    const location = `${siteUrl}/${locale.route}${route}`;
    const alternates = locales
      .map(
        (alternate) =>
          `    <xhtml:link rel="alternate" hreflang="${alternate.hreflang}" href="${escapeXml(`${siteUrl}/${alternate.route}${route}`)}" />`,
      )
      .join('\n');
    return `  <url>
    <loc>${escapeXml(location)}</loc>
    <lastmod>${updated}</lastmod>
${alternates}
    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(`${siteUrl}/en${route}`)}" />
  </url>`;
  }),
);

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlEntries.join('\n')}
</urlset>
`;

const robots = `User-agent: *
Allow: /

Disallow: /admin
Disallow: /*/admin
Disallow: /internal
Disallow: /*/internal
Disallow: /dashboard
Disallow: /*/dashboard
Disallow: /account
Disallow: /*/account
Disallow: /api

Sitemap: ${siteUrl}/sitemap.xml
`;

fs.mkdirSync(publicDirectory, { recursive: true });
fs.writeFileSync(path.join(publicDirectory, 'sitemap.xml'), sitemap);
fs.writeFileSync(path.join(publicDirectory, 'robots.txt'), robots);
console.log(`Generated ${urlEntries.length} localized sitemap URLs for ${siteUrl}`);
