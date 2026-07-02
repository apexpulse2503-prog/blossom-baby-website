import { createContext } from 'react';
import type { Locale, LanguageDefinition } from './config';

export type LocalizationContextValue = {
  locale: Locale;
  language: LanguageDefinition;
  setLocale: (locale: Locale) => void;
  t: (key: string, replacements?: Record<string, string | number>) => string;
  localizePath: (path: string) => string;
};

export const LocalizationContext = createContext<LocalizationContextValue | null>(null);
