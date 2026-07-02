import routeRegistry from '../routes/registry.json';
import { mediaRegistry, type MediaRegistryKey } from './mediaRegistry';
import type { ContentBlock, PageContentObject, SEOContentSlot } from './types';

type RouteRecord = (typeof routeRegistry)[number];

const pageMedia: Partial<Record<string, MediaRegistryKey>> = {
  home: 'hero',
  healthcare: 'healthcare',
  community: 'community',
  knowledge: 'knowledge',
  blog: 'knowledge',
  advertisers: 'advertisers',
  investors: 'investors',
  leia: 'video',
  'leia-videos': 'video',
  'leia-shorts': 'video',
  'leia-podcast': 'podcast',
  'leia-articles': 'knowledge',
  'ask-leia': 'whoIsLeia',
  'about-leia': 'whoIsLeia',
  'leia-story': 'whoIsLeia',
};

export function createSeoContentSlot(routeId: string): SEOContentSlot {
  const prefix = `seo.routes.${routeId}`;
  const legalRoutes = new Set(['privacy', 'terms', 'cookies', 'gdpr', 'healthcare-disclaimer', 'advertising-policy']);
  const titleKey = legalRoutes.has(routeId) ? `legal.${routeId}.seo.title` : `${prefix}.title`;
  const descriptionKey = legalRoutes.has(routeId) ? `legal.${routeId}.seo.description` : `${prefix}.description`;
  return {
    titleKey,
    descriptionKey,
    keywordsKey: `${prefix}.keywords`,
    openGraph: {
      titleKey,
      descriptionKey,
      image: null,
    },
    twitter: {
      titleKey,
      descriptionKey,
      image: null,
    },
    structuredData: {
      type: routeId === 'knowledge' || routeId === 'blog' ? 'CollectionPage' : 'WebPage',
      nameKey: titleKey,
      descriptionKey,
    },
  };
}

const createPageObject = (route: RouteRecord): PageContentObject => {
  const mediaKey = pageMedia[route.id] ?? 'default';
  const seo = createSeoContentSlot(route.id);
  return {
    id: route.id,
    routeId: route.id,
    titleKey: seo.titleKey,
    subtitleKey: seo.descriptionKey,
    descriptionKey: seo.descriptionKey,
    cta: [],
    stats: [],
    media: mediaRegistry[mediaKey],
    seo,
    sections: [],
  };
};

export const pageContentRegistry: Record<string, PageContentObject> = Object.fromEntries(
  routeRegistry.map((route) => [route.id, createPageObject(route)]),
);

export function registerPageSections(routeId: string, sections: ContentBlock[]) {
  const page = pageContentRegistry[routeId];
  if (page) page.sections = sections;
}

export function getPageContent(routeId: string): PageContentObject | undefined {
  return pageContentRegistry[routeId];
}
