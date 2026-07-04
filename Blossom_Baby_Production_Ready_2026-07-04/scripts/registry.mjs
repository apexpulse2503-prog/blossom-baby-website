import fs from 'node:fs';
import path from 'node:path';

export function loadLocaleRegistry(root) {
  const translationsDirectory = path.join(root, 'src/translations');
  const locales = fs.readdirSync(translationsDirectory, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => path.join(translationsDirectory, entry.name, 'manifest.json'))
    .filter((manifestPath) => fs.existsSync(manifestPath))
    .map((manifestPath) => JSON.parse(fs.readFileSync(manifestPath, 'utf8')))
    .sort((left, right) => left.order - right.order);

  const codes = new Set(locales.map(({ code }) => code));
  if (codes.size !== locales.length) throw new Error('Duplicate locale code in localization manifests');
  if (!codes.has('en')) throw new Error('The default en locale manifest is required');
  return locales;
}

export function loadRouteRegistry(root) {
  return JSON.parse(
    fs.readFileSync(path.join(root, 'src/routes/registry.json'), 'utf8'),
  );
}

function parseCatalogSource(root, locale, visited = new Set()) {
  if (visited.has(locale)) throw new Error(`Circular translation alias: ${locale}`);
  visited.add(locale);
  const source = fs.readFileSync(
    path.join(root, `src/translations/${locale}/messages.ts`),
    'utf8',
  );
  const json = source.match(/=\s*(\{[\s\S]*\});\s*export default/)?.[1];
  if (json) return JSON.parse(json);

  const alias = source.match(/export\s+\{\s*default\s*\}\s+from\s+['"]\.\.\/([^/'"]+)\/messages['"]/)?.[1];
  if (alias) return parseCatalogSource(root, alias, visited);
  throw new Error(`Unable to parse translation catalog: ${locale}`);
}

export function loadCatalog(root, locale) {
  const fallback = parseCatalogSource(root, 'en');
  if (locale === 'en') return fallback;
  return { ...fallback, ...parseCatalogSource(root, locale) };
}
