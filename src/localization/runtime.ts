import { defaultLocale, type Locale } from './config';
import type { TranslationResource } from './types';

let activeLocale: Locale = defaultLocale;
let activeResource: TranslationResource | null = null;
let fallbackResource: TranslationResource | null = null;

export function initializeRuntimeLocale(
  locale: Locale,
  resource: TranslationResource,
  fallback: TranslationResource,
) {
  activeLocale = locale;
  activeResource = resource;
  fallbackResource = fallback;
}

export function setRuntimeLocale(locale: Locale) {
  activeLocale = locale;
}

export function getRuntimeLocale() {
  return activeLocale;
}

export function getRuntimeResource() {
  return activeResource ?? fallbackResource;
}

export function tr(key: string, replacements?: Record<string, string | number>) {
  const message =
    activeResource?.messages[key] ??
    fallbackResource?.messages[key] ??
    key;

  if (!replacements) return message;

  return Object.entries(replacements).reduce(
    (result, [name, value]) => result.split(`{{${name}}}`).join(String(value)),
    message,
  );
}
