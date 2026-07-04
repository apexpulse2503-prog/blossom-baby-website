export type TranslationKey = string;

export type ContentCTA = {
  labelKey: TranslationKey;
  to: string;
};

export type ContentStat = {
  value: string;
  labelKey: TranslationKey;
  detailKey?: TranslationKey;
};

export type MediaBinding = {
  image: string | null;
  video: string | null;
  background: string | null;
  thumbnail: string | null;
  poster: string | null;
  fallback: string;
};

export type SEOContentSlot = {
  titleKey: TranslationKey;
  descriptionKey: TranslationKey;
  keywordsKey: TranslationKey;
  openGraph: {
    titleKey: TranslationKey;
    descriptionKey: TranslationKey;
    image: string | null;
  };
  twitter: {
    titleKey: TranslationKey;
    descriptionKey: TranslationKey;
    image: string | null;
  };
  structuredData: {
    type: string;
    nameKey: TranslationKey;
    descriptionKey: TranslationKey;
  };
};

export type ContentBlock = {
  id: string;
  titleKey: TranslationKey;
  subtitleKey: TranslationKey;
  descriptionKey: TranslationKey;
  cta: ContentCTA[];
  stats: ContentStat[];
  media: MediaBinding;
  seo: SEOContentSlot;
};

export type PageContentObject = ContentBlock & {
  routeId: string;
  sections: ContentBlock[];
};
