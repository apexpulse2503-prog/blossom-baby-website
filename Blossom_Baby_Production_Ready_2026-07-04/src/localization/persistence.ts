import { languageStorageKey, type Locale } from './config';

export function persistLocale(locale: Locale) {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(languageStorageKey, locale);
  }
}
