import fs from 'node:fs';
import path from 'node:path';
import { loadCatalog, loadLocaleRegistry } from './registry.mjs';

const root = process.cwd();
const locales = loadLocaleRegistry(root).map(({ code }) => code);
const sourceFiles = [];

function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) walk(file);
    else if (/\.(?:ts|tsx)$/.test(entry.name)) sourceFiles.push(file);
  }
}

walk(path.join(root, 'src'));

const report = {
  critical: [],
  high: [],
  medium: [],
  low: [],
  metrics: {},
};

const catalogKeys = new Map();
for (const locale of locales) {
  const source = fs.readFileSync(path.join(root, `src/translations/${locale}/messages.ts`), 'utf8');
  const keys = new Set([...source.matchAll(/^\s*"([^"]+)":/gm)].map((match) => match[1]));
  catalogKeys.set(locale, keys);
}

const referenceKeys = catalogKeys.get('en');
for (const locale of locales) {
  const keys = catalogKeys.get(locale);
  if (keys.size === 0) continue;
  const missing = [...referenceKeys].filter((key) => !keys.has(key));
  const extra = [...keys].filter((key) => !referenceKeys.has(key));
  if (missing.length) report.critical.push(`${locale} catalog missing ${missing.length} keys`);
  if (extra.length) report.medium.push(`${locale} catalog has ${extra.length} extra keys`);
}

if (locales.length !== 26) {
  report.critical.push(`Expected 26 locale manifests, found ${locales.length}`);
}

const technicalTranslationPatterns = [
  /^(?:rgba?|hsla?|linear-gradient|radial-gradient|var)\s*\(/i,
  /^\d+px(?:\s+\d+px)+$/i,
  /^(?:glass|shadow(?:-[\w-]+)?)(?:\s|$)/i,
  /^(?:(?:sm|md|lg|xl|2xl|hover|focus|dark):)?(?:w|h|min-w|max-w|min-h|max-h|p[trblxy]?|m[trblxy]?|gap|grid|flex|items|justify|rounded|shadow|bg|text|border|opacity|z|top|right|bottom|left|inset|translate|scale|rotate)-[a-z0-9/[\].-]+(?:\s|$)/,
  /^\d+(?:\.\d+)?(?:ms|s|px|rem|em|vh|vw|%)$/i,
  /^--[a-z0-9-]+$/i,
];
for (const locale of locales) {
  const messages = loadCatalog(root, locale);
  const technicalKeys = Object.entries(messages)
    .filter(([, value]) => technicalTranslationPatterns.some((pattern) => pattern.test(value)))
    .map(([key]) => key);
  if (technicalKeys.length) {
    report.critical.push(`${locale} catalog contains technical values: ${technicalKeys.join(', ')}`);
  }
}

const usedKeys = new Set();
const rawInternalLinks = [];
const missingLocalAssets = [];
for (const file of sourceFiles) {
  const source = fs.readFileSync(file, 'utf8');
  for (const match of source.matchAll(/\btr\(\s*['"]([^'"]+)['"]/g)) usedKeys.add(match[1]);
  for (const match of source.matchAll(/href=["'](\/[^"'#]*)["']/g)) {
    rawInternalLinks.push(`${path.relative(root, file)}:${match[1]}`);
  }
  for (const match of source.matchAll(/(?:src|image):\s*['"](\/[^'"]+)['"]/g)) {
    const asset = path.join(root, 'public', match[1]);
    if (!fs.existsSync(asset)) missingLocalAssets.push(`${path.relative(root, file)}:${match[1]}`);
  }
}

const missingTranslationKeys = [...usedKeys].filter((key) => !referenceKeys.has(key));
if (missingTranslationKeys.length) {
  report.critical.push(`Missing translation keys: ${missingTranslationKeys.join(', ')}`);
}
if (rawInternalLinks.length) {
  report.medium.push(`Raw root-relative anchors remain: ${rawInternalLinks.join(', ')}`);
}
if (missingLocalAssets.length) {
  report.critical.push(`Missing local assets: ${missingLocalAssets.join(', ')}`);
}

const manifest = JSON.parse(fs.readFileSync(path.join(root, 'public/manifest.webmanifest'), 'utf8'));
for (const icon of manifest.icons ?? []) {
  if (!fs.existsSync(path.join(root, 'public', icon.src))) {
    report.critical.push(`PWA icon missing: ${icon.src}`);
  }
}

const index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
if (index.includes('/vite.svg')) report.critical.push('Default Vite favicon remains');
if (!index.includes('manifest.webmanifest')) report.high.push('PWA manifest is not linked');

const dist = path.join(root, 'dist');
if (fs.existsSync(dist)) {
  const htmlFiles = [];
  const collectHtml = (directory) => {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      const file = path.join(directory, entry.name);
      if (entry.isDirectory()) collectHtml(file);
      else if (entry.name.endsWith('.html')) htmlFiles.push(file);
    }
  };
  collectHtml(dist);
  let seoFailures = 0;
  for (const file of htmlFiles) {
    if (file.endsWith(`${path.sep}offline.html`)) continue;
    const html = fs.readFileSync(file, 'utf8');
    const required = [
      /<title>[^<]+<\/title>/,
      /<meta name="description" content="[^"]+"/,
      /<link rel="canonical" href="[^"]+"/,
      /<meta property="og:title" content="[^"]+"/,
      /<script[^>]+application\/ld\+json/,
    ];
    if (required.some((pattern) => !pattern.test(html))) seoFailures += 1;
  }
  if (seoFailures) report.high.push(`${seoFailures} generated HTML files have incomplete SEO`);
  report.metrics.generatedHtmlFiles = htmlFiles.length;
}

const secretPatterns = [
  /sk_live_[A-Za-z0-9]+/,
  /AKIA[0-9A-Z]{16}/,
  /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,
];
const secretFiles = sourceFiles.concat([
  path.join(root, '.env.example'),
  path.join(root, 'vercel.json'),
]);
for (const file of secretFiles) {
  const source = fs.readFileSync(file, 'utf8');
  if (secretPatterns.some((pattern) => pattern.test(source))) {
    report.critical.push(`Potential secret found in ${path.relative(root, file)}`);
  }
}

report.metrics.catalogKeys = Object.fromEntries(
  locales.map((locale) => [locale, catalogKeys.get(locale).size]),
);
report.metrics.usedTranslationKeys = usedKeys.size;
report.metrics.rawInternalLinks = rawInternalLinks.length;
report.metrics.sourceFiles = sourceFiles.length;
report.metrics.pwaIcons = manifest.icons?.length ?? 0;

console.log(JSON.stringify(report, null, 2));
if (report.critical.length || report.high.length) process.exitCode = 1;
