import { defaultLocale, isLocaleSegment, normalizeLocale, type Locale } from './config';

export function stripLocale(pathname: string) {
  const parts = pathname.split('/').filter(Boolean);
  if (isLocaleSegment(parts[0])) parts.shift();
  return `/${parts.join('/')}`.replace(/\/$/, '') || '/';
}

export function localizePath(path: string, locale: Locale = defaultLocale) {
  if (/^(https?:|mailto:|tel:)/.test(path)) return path;

  const [pathnameAndQuery, hash = ''] = path.split('#');
  const [pathname, query = ''] = pathnameAndQuery.split('?');
  const cleanPath = stripLocale(pathname || '/');
  const canonicalLocale = normalizeLocale(locale) ?? defaultLocale;
  const localized = cleanPath === '/' ? `/${canonicalLocale}` : `/${canonicalLocale}${cleanPath}`;

  return `${localized}${query ? `?${query}` : ''}${hash ? `#${hash}` : ''}`;
}

export function switchLocalePath(currentPath: string, locale: Locale) {
  const url = new URL(currentPath, 'https://blossom-baby.local');
  return localizePath(`${stripLocale(url.pathname)}${url.search}${url.hash}`, locale);
}
