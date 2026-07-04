import { defaultLocale, languageStorageKey, languages, normalizeLocale, type Locale } from './config';

export function localeFromPath(pathname: string): Locale | null {
  const firstSegment = pathname.split('/').filter(Boolean)[0];
  return normalizeLocale(firstSegment);
}

export function detectSavedLocale(): Locale | null {
  if (typeof window === 'undefined') return null;
  const saved = window.localStorage.getItem(languageStorageKey);
  return normalizeLocale(saved);
}

export function detectBrowserLocale(): Locale | null {
  if (typeof navigator === 'undefined') return null;
  const browserLanguages = navigator.languages?.length ? navigator.languages : [navigator.language];

  for (const browserLanguage of browserLanguages) {
    const base = browserLanguage.toLowerCase().split('-')[0];
    const match = languages.find(({ browserCodes }) => browserCodes.includes(base));
    if (match) return match.code;
  }

  return null;
}

export function detectLocale(pathname = typeof window === 'undefined' ? '/' : window.location.pathname): Locale {
  return localeFromPath(pathname) ?? detectSavedLocale() ?? detectBrowserLocale() ?? defaultLocale;
}
