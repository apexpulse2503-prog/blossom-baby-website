import type { Locale } from './config';
import type { TranslationResource } from './types';

export interface TranslationRepository {
  get(locale: Locale): TranslationResource;
  has(locale: string): boolean;
}

export type TranslationResourceLoader = (locale: Locale) => Promise<TranslationResource>;
