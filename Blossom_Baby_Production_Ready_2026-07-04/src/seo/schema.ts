import type { Locale } from '../localization/config';
import type { ArticleSeoRecord, BreadcrumbItem, PageSeo } from './types';

type SchemaContext = {
  canonical: string;
  siteUrl: string;
  locale: Locale;
  htmlLang: string;
  seo: PageSeo;
};

const organizationId = (siteUrl: string) => `${siteUrl}/#organization`;
const websiteId = (siteUrl: string) => `${siteUrl}/#website`;

export function organizationSchema(siteUrl: string, image: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': organizationId(siteUrl),
    name: 'Blossom Baby',
    url: siteUrl,
    logo: new URL(image, siteUrl).toString(),
  };
}

export function websiteSchema(siteUrl: string, htmlLang: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': websiteId(siteUrl),
    url: siteUrl,
    name: 'Blossom Baby',
    inLanguage: htmlLang,
    publisher: { '@id': organizationId(siteUrl) },
  };
}

export function softwareApplicationSchema(siteUrl: string, image: string) {
  return {
    '@context': 'https://schema.org',
    '@type': ['SoftwareApplication', 'MobileApplication'],
    '@id': `${siteUrl}/#application`,
    name: 'Blossom Baby',
    applicationCategory: 'LifestyleApplication',
    operatingSystem: 'Web',
    url: siteUrl,
    image: new URL(image, siteUrl).toString(),
    publisher: { '@id': organizationId(siteUrl) },
    offers: { '@type': 'Offer', availability: 'https://schema.org/PreOrder' },
  };
}

export function medicalWebPageSchema(
  canonical: string,
  siteUrl: string,
  htmlLang: string,
  name: string,
  description: string,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    '@id': `${canonical}#medical-webpage`,
    url: canonical,
    name,
    description,
    inLanguage: htmlLang,
    isPartOf: { '@id': websiteId(siteUrl) },
    publisher: { '@id': organizationId(siteUrl) },
    lastReviewed: '2026-07-01',
  };
}

export function webpageSchema({ canonical, siteUrl, htmlLang, seo }: SchemaContext) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${canonical}#webpage`,
    url: canonical,
    name: seo.title,
    description: seo.description,
    inLanguage: htmlLang,
    isPartOf: { '@id': websiteId(siteUrl) },
    about: { '@id': organizationId(siteUrl) },
    primaryImageOfPage: new URL(seo.image, siteUrl).toString(),
  };
}

export function breadcrumbSchema(
  siteUrl: string,
  locale: Locale,
  breadcrumbs: BreadcrumbItem[],
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: new URL(
        item.path === '/' ? `/${locale}` : `/${locale}${item.path}`,
        siteUrl,
      ).toString(),
    })),
  };
}

export function contactSchema(
  siteUrl: string,
  canonical: string,
  htmlLang: string,
  name: string,
  description: string,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': `${canonical}#contact`,
    url: canonical,
    name,
    description,
    inLanguage: htmlLang,
    about: { '@id': organizationId(siteUrl) },
  };
}

export function healthcareOrganizationSchema(
  siteUrl: string,
  canonical: string,
  name: string,
  description: string,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalOrganization',
    '@id': `${canonical}#healthcare-network`,
    name,
    url: canonical,
    parentOrganization: { '@id': organizationId(siteUrl) },
    description,
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: a,
      },
    })),
  };
}

export function articleSchema(
  siteUrl: string,
  canonical: string,
  htmlLang: string,
  article: ArticleSeoRecord,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    image: new URL(article.image, siteUrl).toString(),
    datePublished: article.publishedAt,
    dateModified: article.modifiedAt ?? article.publishedAt,
    inLanguage: htmlLang,
    mainEntityOfPage: canonical,
    author: { '@type': 'Person', name: article.authorName },
    publisher: { '@id': organizationId(siteUrl) },
    keywords: article.tags.join(', '),
    articleSection: article.category,
    timeRequired: `PT${article.readingTimeMinutes}M`,
  };
}

export function eventSchemaFoundation() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
  };
}

export function reviewSchemaFoundation() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Review',
  };
}
