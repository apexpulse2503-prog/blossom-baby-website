export type Locale = string;
export type TextDirection = 'ltr' | 'rtl';

export type LanguageDefinition = {
  code: Locale;
  label: string;
  nativeName: string;
  htmlLang: string;
  hreflang: string;
  browserCodes: string[];
  direction: TextDirection;
  order: number;
  aliases?: string[];
};

type ManifestModule = { default: LanguageDefinition };

const manifestModules = import.meta.glob<ManifestModule>(
  '../translations/*/manifest.json',
  { eager: true, import: 'default' },
);

export const languages = Object.values(manifestModules)
  .map((manifest) => manifest as unknown as LanguageDefinition)
  .sort((left, right) => left.order - right.order);

if (languages.length === 0) {
  throw new Error('No localization manifests were discovered');
}

export const supportedLocales: Locale[] = languages.map(({ code }) => code);
export const defaultLocale: Locale = 'en';
export const languageStorageKey = 'blossom-baby-locale';
export const futureLocaleCodes: Locale[] = [];

const canonicalLocales = new Set(supportedLocales);
const localeAliases = new Map<string, Locale>(
  languages.flatMap(({ code, aliases = [] }) =>
    aliases.map((alias) => [alias.toLowerCase(), code] as const),
  ),
);

if (!canonicalLocales.has(defaultLocale)) {
  throw new Error(`Default locale is not registered: ${defaultLocale}`);
}

export function normalizeLocale(value: string | null | undefined): Locale | null {
  if (!value) return null;
  const normalized = value.toLowerCase();
  if (canonicalLocales.has(normalized)) return normalized;
  return localeAliases.get(normalized) ?? null;
}

export function isLocale(value: string | null | undefined): value is Locale {
  return Boolean(value && canonicalLocales.has(value.toLowerCase()));
}

export function isLocaleSegment(value: string | null | undefined) {
  return normalizeLocale(value) !== null;
}

export function getLanguage(locale: Locale) {
  return languages.find(({ code }) => code === locale) ?? languages[0];
}
