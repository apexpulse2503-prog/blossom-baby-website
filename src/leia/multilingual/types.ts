import { futureLocaleCodes, supportedLocales } from '../../localization/config';

export const leiaActiveLocales = supportedLocales;
export const leiaFutureLocales = futureLocaleCodes;
export type LeiaLocale = (typeof leiaActiveLocales)[number] | (typeof leiaFutureLocales)[number];

export type LanguageDetection = {
  locale: LeiaLocale;
  confidence: number;
  source: 'saved-preference' | 'route' | 'browser' | 'message' | 'fallback';
};

export interface MultilingualEngine {
  detect(input: { routeLocale?: string; browserLanguages?: string[]; text?: string }): Promise<LanguageDetection>;
  translate(input: { text: string; source: LeiaLocale; target: LeiaLocale; preserveTerms?: string[] }): Promise<string>;
  localizeAnswer(input: { text: string; locale: LeiaLocale; country?: string }): Promise<string>;
}

export const multilingualQualityPolicy = {
  safetyClassificationInOriginalLanguage: true,
  preserveMedicalTerms: true,
  fallbackLocale: 'en',
  rightToLeftReady: true,
  humanReviewForPublishedGeneratedContent: true,
} as const;
