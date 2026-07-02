import fs from 'node:fs';
import path from 'node:path';
import { loadCatalog, loadLocaleRegistry, loadRouteRegistry } from './registry.mjs';

const root = process.cwd();
const dist = process.env.DIST_DIR
  ? path.resolve(process.env.DIST_DIR)
  : path.join(root, 'dist');
const template = fs
  .readFileSync(path.join(dist, 'index.html'), 'utf8')
  .replace(/\s*<link rel="canonical"[^>]*>/g, '')
  .replace(/\s*<script[^>]*data-blossom-schema-static[^>]*>[\s\S]*?<\/script>/g, '');
const siteUrl = (process.env.SITE_URL || process.env.VITE_SITE_URL || 'https://blossombaby.com').replace(/\/$/, '');
const socialImagePath = '/images/ChatGPT_Image_22_июн._2026_г.,_20_02_29.png';
const socialImage = new URL(socialImagePath, siteUrl).toString();
const locales = loadLocaleRegistry(root).map(({ code, htmlLang, direction }) => ({
  route: code,
  lang: htmlLang,
  direction,
}));
const routes = loadRouteRegistry(root);
const contentRegistry = JSON.parse(
  fs.readFileSync(path.join(root, 'scripts/seo-content.json'), 'utf8'),
);
const assetDirectory = path.join(dist, 'assets');
const assetFiles = fs.readdirSync(assetDirectory);
const findAsset = (prefix) => assetFiles.find((file) => file.startsWith(prefix));
const appAsset = findAsset('App-');
const homeAsset = findAsset('HomePage-');
const englishMessagesAsset = assetFiles.find(
  (file) =>
    file.startsWith('messages-') &&
    file.endsWith('.js') &&
    fs.readFileSync(path.join(assetDirectory, file), 'utf8').includes('Your Family'),
);
const modulePreload = (file) =>
  file ? `<link rel="modulepreload" crossorigin href="/assets/${file}" />` : '';
const sharedModulePreloads = [appAsset, englishMessagesAsset].map(modulePreload).join('');
const homeModulePreloads = modulePreload(homeAsset);

const faqKeys = [
  ['content.what.is.blossom.baby.and.who.is.it.for.a835d244aa', 'content.blossom.baby.is.a.premium.family.ecosystem.4677e8d10a'],
  ['content.what.is.leia.and.how.does.she.help.my.fami.1b3d08835e', 'content.leia.is.your.ai.family.companion.trained.o.67cd8ea62a'],
  ['content.is.blossom.baby.free.to.use.ed47b56683', 'content.early.access.is.completely.free.for.foundi.5ec450ea9b'],
  ['content.is.my.health.data.private.and.secure.68248dfda5', 'content.absolutely.blossom.baby.is.gdpr.compliant..ca5319b9ba'],
  ['content.which.countries.is.blossom.baby.available..75e1fa04e4', 'content.we.re.currently.live.in.47.countries.acros.4e5d633747'],
  ['content.what.advertising.formats.does.blossom.baby.fccbee3c2d', 'content.we.offer.contextual.native.placements.in.t.2b8eca0a79'],
  ['content.what.is.the.minimum.advertising.budget.6b5a543835', 'content.our.advertising.programs.start.from.1.000..4aab7a8d2b'],
  ['content.how.is.audience.targeting.managed.da1b49d209', 'content.our.audience.segments.are.based.on.pregnan.2ed12fc042'],
  ['content.what.performance.metrics.do.advertisers.re.d729e9c613', 'content.real.time.campaign.dashboards.showing.impr.95a9f8b5ba'],
  ['content.how.do.i.join.the.blossom.baby.healthcare..443496d715', 'content.submit.a.partnership.application.through.o.8ca8ab6678'],
  ['content.what.does.the.healthcare.partnership.inclu.61357cc926', 'content.verified.status.and.badge.listing.in.our.d.fd053d09f5'],
  ['content.is.blossom.baby.s.medical.guidance.clinica.b2c1981a47', 'content.yes.every.health.recommendation.from.leia..3e7b71ae1f'],
  ['content.is.blossom.baby.currently.raising.investme.6bd1fd4b17', 'content.we.are.selectively.opening.a.strategic.fun.6776df1cde'],
  ['content.what.stage.is.blossom.baby.at.30ce20fbdd', 'content.we.re.a.post.revenue.product.launched.star.b505005912'],
  ['content.how.can.i.request.an.investor.deck.702e018744', 'content.reach.out.through.our.investor.relations.c.108e67d14c'],
];

const escapeAttribute = (value) =>
  value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const scriptJson = (value) => JSON.stringify(value).replace(/</g, '\\u003c');
const routeKey = (route, field) =>
  route.legal ? `legal.${route.id}.seo.${field}` : `seo.routes.${route.id}.${field}`;

for (const locale of locales) {
  const messages = loadCatalog(root, locale.route);
  for (const route of routes) {
    const title = messages[routeKey(route, 'title')];
    const description = messages[routeKey(route, 'description')];
    const keywords = messages[`seo.routes.${route.id}.keywords`] ?? '';
    if (!title || !description) throw new Error(`Missing SEO metadata: ${locale.route} ${route.id}`);

    const pathname = `/${locale.route}${route.path}`;
    const canonical = `${siteUrl}${pathname}`;
    const alternates = locales
      .map(
        (alternate) =>
          `<link rel="alternate" hreflang="${alternate.lang}" href="${siteUrl}/${alternate.route}${route.path}" />`,
      )
      .concat(
        `<link rel="alternate" hreflang="x-default" href="${siteUrl}/en${route.path}" />`,
      )
      .join('');
    const breadcrumbItems = [
      {
        '@type': 'ListItem',
        position: 1,
        name: messages['seo.breadcrumbs.home'],
        item: `${siteUrl}/${locale.route}`,
      },
      ...(route.path
        ? [
            {
              '@type': 'ListItem',
              position: 2,
              name: title.replace(/\s*[|—-]\s*Blossom Baby.*$/i, ''),
              item: canonical,
            },
          ]
        : []),
    ];
    const schemas = [
      {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        '@id': `${siteUrl}/#organization`,
        name: 'Blossom Baby',
        url: siteUrl,
        logo: socialImage,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: 'Blossom Baby',
        inLanguage: locale.lang,
        publisher: { '@id': `${siteUrl}/#organization` },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        '@id': `${canonical}#webpage`,
        url: canonical,
        name: title,
        description,
        inLanguage: locale.lang,
        isPartOf: { '@id': `${siteUrl}/#website` },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbItems,
      },
    ];
    if (route.id === 'home') {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqKeys.map(([question, answer]) => ({
          '@type': 'Question',
          name: messages[question],
          acceptedAnswer: { '@type': 'Answer', text: messages[answer] },
        })),
      });
    }
    if (route.contact) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        '@id': `${canonical}#contact`,
        url: canonical,
        name: title,
        description,
        inLanguage: locale.lang,
      });
    }
    if (route.healthcare) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'MedicalOrganization',
        '@id': `${canonical}#healthcare-network`,
        url: canonical,
        name: title,
        description,
        parentOrganization: { '@id': `${siteUrl}/#organization` },
      });
    }

    const headAdditions = `${sharedModulePreloads}${route.id === 'home' ? homeModulePreloads : ''}<link rel="canonical" href="${canonical}" />${alternates}${schemas
      .map(
        (schema, index) =>
          `<script type="application/ld+json" data-blossom-schema-static="${index}">${scriptJson(schema)}</script>`,
      )
      .join('')}`;
    let html = template
      .replace(/<html lang="[^"]*"/, `<html lang="${locale.lang}"`)
      .replace(/<html lang="([^"]*)"(?: dir="[^"]*")?/, `<html lang="$1" dir="${locale.direction}"`)
      .replace(/<title>.*?<\/title>/, `<title>${escapeAttribute(title)}</title>`)
      .replace(/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${escapeAttribute(description)}" />`)
      .replace(/<meta name="keywords" content="[^"]*"\s*\/?>/, `<meta name="keywords" content="${escapeAttribute(keywords)}" />`)
      .replace(/<meta name="language" content="[^"]*"\s*\/?>/, `<meta name="language" content="${locale.lang}" />`)
      .replace(/<meta property="og:locale" content="[^"]*"\s*\/?>/, `<meta property="og:locale" content="${locale.lang}" />`)
      .replace(/<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${escapeAttribute(title)}" />`)
      .replace(/<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${escapeAttribute(description)}" />`)
      .replace(/<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${canonical}" />`)
      .replace(/<meta property="og:image" content="[^"]*"\s*\/?>/, `<meta property="og:image" content="${escapeAttribute(socialImage)}" />`)
      .replace(/<meta property="og:image:alt" content="[^"]*"\s*\/?>/, `<meta property="og:image:alt" content="${escapeAttribute(title)}" />`)
      .replace(/<meta name="twitter:title" content="[^"]*"\s*\/?>/, `<meta name="twitter:title" content="${escapeAttribute(title)}" />`)
      .replace(/<meta name="twitter:description" content="[^"]*"\s*\/?>/, `<meta name="twitter:description" content="${escapeAttribute(description)}" />`)
      .replace(/<meta name="twitter:image" content="[^"]*"\s*\/?>/, `<meta name="twitter:image" content="${escapeAttribute(socialImage)}" />`)
      .replace(/<meta name="twitter:image:alt" content="[^"]*"\s*\/?>/, `<meta name="twitter:image:alt" content="${escapeAttribute(title)}" />`)
      .replace('</head>', `${headAdditions}</head>`);

    const outputDirectory = path.join(dist, locale.route, route.path.replace(/^\//, ''));
    fs.mkdirSync(outputDirectory, { recursive: true });
    fs.writeFileSync(path.join(outputDirectory, 'index.html'), html);
  }
}

for (const locale of locales) {
  const editorialLocale = locale.route === 'uk' || locale.route === 'ru' ? locale.route : 'en';
  for (const article of contentRegistry.articles) {
    const localized = article.locales[editorialLocale] ?? article.locales.en;
    for (const base of ['knowledge', 'blog']) {
      const routePath = `/${base}/${article.category}/${article.slug}`;
      const canonical = `${siteUrl}/${locale.route}${routePath}`;
      const articleImage = new URL(article.image, siteUrl).toString();
      const alternates = locales
        .map(
          (alternate) =>
            `<link rel="alternate" hreflang="${alternate.lang}" href="${siteUrl}/${alternate.route}${routePath}" />`,
        )
        .concat(
          `<link rel="alternate" hreflang="x-default" href="${siteUrl}/en${routePath}" />`,
        )
        .join('');
      const schemas = [
        {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          '@id': `${canonical}#webpage`,
          url: canonical,
          name: localized.title,
          description: localized.description,
          inLanguage: locale.lang,
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Blossom Baby', item: `${siteUrl}/${locale.route}` },
            { '@type': 'ListItem', position: 2, name: base === 'knowledge' ? 'Knowledge' : 'Blog', item: `${siteUrl}/${locale.route}/${base}` },
            { '@type': 'ListItem', position: 3, name: localized.title, item: canonical },
          ],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: localized.title,
          description: localized.description,
          image: articleImage,
          datePublished: article.publishedAt,
          dateModified: article.modifiedAt ?? article.publishedAt,
          inLanguage: locale.lang,
          mainEntityOfPage: canonical,
          author: { '@type': 'Organization', name: article.authorName },
          publisher: { '@id': `${siteUrl}/#organization` },
          keywords: article.tags.join(', '),
          articleSection: article.category,
          timeRequired: `PT${article.readingTimeMinutes}M`,
        },
      ];
      const headAdditions = `${sharedModulePreloads}<link rel="canonical" href="${canonical}" />${alternates}${schemas
        .map(
          (schema, index) =>
            `<script type="application/ld+json" data-blossom-schema-static="article-${index}">${scriptJson(schema)}</script>`,
        )
        .join('')}`;
      const html = template
        .replace(/<html lang="[^"]*"/, `<html lang="${locale.lang}"`)
        .replace(/<html lang="([^"]*)"(?: dir="[^"]*")?/, `<html lang="$1" dir="${locale.direction}"`)
        .replace(/<title>.*?<\/title>/, `<title>${escapeAttribute(localized.title)} | Blossom Baby</title>`)
        .replace(/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${escapeAttribute(localized.description)}" />`)
        .replace(/<meta name="keywords" content="[^"]*"\s*\/?>/, `<meta name="keywords" content="${escapeAttribute(article.tags.join(', '))}" />`)
        .replace(/<meta name="language" content="[^"]*"\s*\/?>/, `<meta name="language" content="${locale.lang}" />`)
        .replace(/<meta property="og:type" content="[^"]*"\s*\/?>/, '<meta property="og:type" content="article" />')
        .replace(/<meta property="og:locale" content="[^"]*"\s*\/?>/, `<meta property="og:locale" content="${locale.lang}" />`)
        .replace(/<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${escapeAttribute(localized.title)}" />`)
        .replace(/<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${escapeAttribute(localized.description)}" />`)
        .replace(/<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${canonical}" />`)
        .replace(/<meta property="og:image" content="[^"]*"\s*\/?>/, `<meta property="og:image" content="${articleImage}" />`)
        .replace(/<meta name="twitter:title" content="[^"]*"\s*\/?>/, `<meta name="twitter:title" content="${escapeAttribute(localized.title)}" />`)
        .replace(/<meta name="twitter:description" content="[^"]*"\s*\/?>/, `<meta name="twitter:description" content="${escapeAttribute(localized.description)}" />`)
        .replace(/<meta name="twitter:image" content="[^"]*"\s*\/?>/, `<meta name="twitter:image" content="${articleImage}" />`)
        .replace('</head>', `${headAdditions}</head>`);
      const outputDirectory = path.join(dist, locale.route, base, article.category, article.slug);
      fs.mkdirSync(outputDirectory, { recursive: true });
      fs.writeFileSync(path.join(outputDirectory, 'index.html'), html);
    }
  }
}

console.log(`Generated ${(routes.length + contentRegistry.articles.length * 2) * locales.length} localized HTML SEO shells`);
