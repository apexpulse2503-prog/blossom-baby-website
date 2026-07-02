import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { languages, supportedLocales } from '../localization/config';
import { switchLocalePath } from '../localization/path';
import { getRuntimeLocale } from '../localization/runtime';
import { getAllFaqs } from '../content/faqData';
import { getSiteUrl, seoConfig } from './config';
import { getRouteSeo } from './routeSeo';
import {
  articleSchema,
  breadcrumbSchema,
  contactSchema,
  faqSchema,
  healthcareOrganizationSchema,
  organizationSchema,
  medicalWebPageSchema,
  softwareApplicationSchema,
  webpageSchema,
  websiteSchema,
} from './schema';
import { trackSeoEvent } from './analytics';
import { findKnowledgeArticle } from './contentRegistry';
import { stripLocale } from '../localization/path';

function upsertMeta(
  selector: string,
  key: 'name' | 'property' | 'http-equiv',
  keyValue: string,
  value: string,
) {
  let meta = document.head.querySelector<HTMLMetaElement>(selector);
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute(key, keyValue);
    document.head.appendChild(meta);
  }
  meta.content = value;
}

function upsertLink(rel: string, href: string, hreflang?: string) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let link = document.head.querySelector<HTMLLinkElement>(selector);
  if (!link) {
    link = document.createElement('link');
    link.rel = rel;
    if (hreflang) link.hreflang = hreflang;
    document.head.appendChild(link);
  }
  link.href = href;
}

function setSchemas(schemas: object[]) {
  document
    .querySelectorAll('script[data-blossom-schema], script[data-blossom-schema-static]')
    .forEach((node) => node.remove());
  schemas.forEach((schema, index) => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.dataset.blossomSchema = String(index);
    script.text = JSON.stringify(schema).replace(/</g, '\\u003c');
    document.head.appendChild(script);
  });
}

export default function SEOManager() {
  const location = useLocation();

  useEffect(() => {
    const locale = getRuntimeLocale();
    const language = languages.find(({ code }) => code === locale) ?? languages[0];
    const seo = getRouteSeo(location.pathname);
    const siteUrl = getSiteUrl();
    const canonicalPath = `${location.pathname}`;
    const canonical = new URL(canonicalPath, siteUrl).toString();
    const socialImage = new URL(seo.image, siteUrl).toString();

    document.title = seo.title;
    upsertMeta('meta[name="description"]', 'name', 'description', seo.description);
    upsertMeta('meta[name="keywords"]', 'name', 'keywords', seo.keywords);
    upsertMeta('meta[name="robots"]', 'name', 'robots', seo.robots);
    upsertMeta('meta[name="language"]', 'name', 'language', language.htmlLang);
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', seo.pageType);
    upsertMeta('meta[property="og:site_name"]', 'property', 'og:site_name', seoConfig.siteName);
    upsertMeta('meta[property="og:locale"]', 'property', 'og:locale', language.htmlLang);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', seo.title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', seo.description);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonical);
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', socialImage);
    upsertMeta('meta[property="og:image:alt"]', 'property', 'og:image:alt', seo.title);
    upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', seoConfig.twitterCard);
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', seo.title);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', seo.description);
    upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', socialImage);
    upsertMeta('meta[name="twitter:image:alt"]', 'name', 'twitter:image:alt', seo.title);
    upsertLink('canonical', canonical);

    supportedLocales.forEach((alternateLocale) => {
      const alternateLanguage =
        languages.find(({ code }) => code === alternateLocale) ?? languages[0];
      const alternatePath = switchLocalePath(canonicalPath, alternateLocale);
      upsertLink(
        'alternate',
        new URL(alternatePath, siteUrl).toString(),
        alternateLanguage.hreflang,
      );
    });
    upsertLink(
      'alternate',
      new URL(switchLocalePath(canonicalPath, 'en'), siteUrl).toString(),
      'x-default',
    );

    const schemas: object[] = [];
    if (seo.schemaTypes.includes('organization')) {
      schemas.push(organizationSchema(siteUrl, seo.image));
    }
    if (seo.schemaTypes.includes('website')) {
      schemas.push(websiteSchema(siteUrl, language.htmlLang));
    }
    if (seo.schemaTypes.includes('webpage')) {
      schemas.push(
        webpageSchema({
          canonical,
          siteUrl,
          locale,
          htmlLang: language.htmlLang,
          seo,
        }),
      );
      schemas.push(breadcrumbSchema(siteUrl, locale, seo.breadcrumbs));
    }
    if (seo.schemaTypes.includes('contact')) {
      schemas.push(
        contactSchema(
          siteUrl,
          canonical,
          language.htmlLang,
          seo.title,
          seo.description,
        ),
      );
    }
    if (seo.schemaTypes.includes('healthcare')) {
      schemas.push(
        healthcareOrganizationSchema(
          siteUrl,
          canonical,
          seo.title,
          seo.description,
        ),
      );
    }
    if (location.pathname === `/${locale}` || location.pathname === `/${locale}/`) {
      schemas.push(faqSchema(getAllFaqs()));
      schemas.push(softwareApplicationSchema(siteUrl, seo.image));
    }
    const route = stripLocale(location.pathname);
    const articleMatch = route.match(/^\/(?:knowledge|blog)\/([^/]+)\/([^/]+)$/);
    const article = articleMatch
      ? findKnowledgeArticle(articleMatch[1], articleMatch[2])
      : undefined;
    if (article) {
      schemas.push(
        articleSchema(siteUrl, canonical, language.htmlLang, article),
      );
    }
    if (route === '/healthcare') {
      schemas.push(
        medicalWebPageSchema(
          canonical,
          siteUrl,
          language.htmlLang,
          seo.title,
          seo.description,
        ),
      );
    }
    setSchemas(schemas);

    const verification = import.meta.env.VITE_GOOGLE_SITE_VERIFICATION?.trim();
    if (verification) {
      upsertMeta(
        'meta[name="google-site-verification"]',
        'name',
        'google-site-verification',
        verification,
      );
    }

    trackSeoEvent({
      name: 'seo_page_view',
      language: locale,
      path: location.pathname,
      referrer: document.referrer || undefined,
    });
  }, [location.pathname]);

  return null;
}
