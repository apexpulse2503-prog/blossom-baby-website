export type TranslationValue = string | TranslationTree;
export type TranslationTree = { [key: string]: TranslationValue };

export type TranslationResource = {
  locale: string;
  messages: Record<string, string>;
  seo: {
    siteName: string;
    defaultTitle: string;
    defaultDescription: string;
  };
};
