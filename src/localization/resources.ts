import { defaultLocale, normalizeLocale, type Locale } from './config';
import type { TranslationResource } from './types';

type MessageModule = { default: Record<string, string> };

const messageModules = import.meta.glob<MessageModule>('../translations/*/messages.ts');
const resourceLoaders = new Map<Locale, () => Promise<MessageModule>>();

for (const [modulePath, loader] of Object.entries(messageModules)) {
  const locale = modulePath.match(/\/translations\/([^/]+)\/messages\.ts$/)?.[1];
  const canonicalLocale = normalizeLocale(locale);
  if (canonicalLocale && canonicalLocale === locale) {
    resourceLoaders.set(canonicalLocale, loader);
  }
}

export async function loadTranslationResource(locale: Locale) {
  const canonicalLocale = normalizeLocale(locale) ?? defaultLocale;
  const loader = resourceLoaders.get(canonicalLocale) ?? resourceLoaders.get(defaultLocale);
  if (!loader) throw new Error(`Missing translation resource: ${canonicalLocale}`);

  const messages = (await loader()).default;
  return {
    locale: canonicalLocale,
    messages,
    seo: {
      siteName: messages['brand.blossom']
        ? `${messages['brand.blossom']} ${messages['brand.baby'] ?? ''}`.trim()
        : 'Blossom Baby',
      defaultTitle: messages['seo.routes.home.title'] ?? 'Blossom Baby',
      defaultDescription: messages['seo.routes.home.description'] ?? '',
    },
  } satisfies TranslationResource;
}

export const translationResourceLoaders = resourceLoaders;
