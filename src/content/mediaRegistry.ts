import type { MediaBinding } from './types';

const EMPTY_MEDIA: MediaBinding = {
  image: null,
  video: null,
  background: null,
  thumbnail: null,
  poster: null,
  fallback: 'abstract-default',
};

const media = (overrides: Partial<MediaBinding>): MediaBinding => ({
  ...EMPTY_MEDIA,
  ...overrides,
});

const CANONICAL_LEIA = {
  portrait: '/media/leia/images/leia-master-portrait.jpg',
  business: '/media/leia/images/leia-business.jpg',
  hero: '/media/website/hero/blossom-leia-hero.jpg',
  family: '/media/website/hero/blossom-leia-hero.jpg',
  healthcare: '/media/leia/images/leia-master-portrait.jpg',
  community: '/media/website/hero/blossom-leia-hero.jpg',
  story: '/media/leia/images/leia-business.jpg',
  assistant: '/media/leia/images/leia-master-portrait.jpg',
} as const;

export const mediaRegistry = {
  hero: media({
    image: CANONICAL_LEIA.hero,
    fallback: 'leia-signal',
  }),
  whoIsLeia: media({
    image: CANONICAL_LEIA.portrait,
    fallback: 'leia-signal',
  }),
  appShowcase: media({
    image: CANONICAL_LEIA.portrait,
    fallback: 'knowledge-library',
  }),
  meetLeia: media({
    image: CANONICAL_LEIA.business,
    fallback: 'leia-signal',
  }),
  healthcare: media({
    image: CANONICAL_LEIA.portrait,
    fallback: 'healthcare-card',
  }),
  community: media({ image: CANONICAL_LEIA.hero, fallback: 'family-garden' }),
  knowledge: media({ fallback: 'knowledge-library' }),
  advertisers: media({ image: CANONICAL_LEIA.business, fallback: 'advertiser-audience' }),
  investors: media({ image: CANONICAL_LEIA.business, fallback: 'investor-ecosystem-map' }),
  leiaHero: media({ image: CANONICAL_LEIA.hero, fallback: 'leia-signal' }),
  leiaBusiness: media({ image: CANONICAL_LEIA.business, fallback: 'leia-signal' }),
  leiaFamily: media({ image: CANONICAL_LEIA.family, fallback: 'family-garden' }),
  leiaHealthcare: media({ image: CANONICAL_LEIA.healthcare, fallback: 'healthcare-card' }),
  leiaCommunity: media({ image: CANONICAL_LEIA.community, fallback: 'community' }),
  leiaStory: media({ image: CANONICAL_LEIA.story, fallback: 'leia-signal' }),
  leiaPortrait: media({ image: CANONICAL_LEIA.portrait, fallback: 'leia-signal' }),
  leiaAssistant: media({ image: CANONICAL_LEIA.assistant, fallback: 'leia-signal' }),
  podcast: media({ fallback: 'leia-signal' }),
  video: media({ fallback: 'leia-signal' }),
  default: EMPTY_MEDIA,
} as const satisfies Record<string, MediaBinding>;

export const responsiveImageSources: Record<string, { srcSet: string; sizes: string }> = {
  [mediaRegistry.hero.image!]: {
    srcSet: '/media/website/hero/blossom-leia-hero-640.jpg 640w, /media/website/hero/blossom-leia-hero-1024.jpg 1024w, /media/website/hero/blossom-leia-hero-1280.jpg 1280w, /media/website/hero/blossom-leia-hero.jpg 1672w',
    sizes: '(max-width: 640px) 100vw, (max-width: 1024px) 92vw, 720px',
  },
  [mediaRegistry.whoIsLeia.image!]: {
    srcSet: '/images/optimized/leia-portrait-480.webp 480w, /images/optimized/leia-portrait-768.webp 768w, /images/optimized/leia-portrait-1122.webp 1122w',
    sizes: '(max-width: 640px) 90vw, 560px',
  },
  [mediaRegistry.healthcare.image!]: {
    srcSet: '/images/optimized/leia-healthcare-480.webp 480w, /images/optimized/leia-healthcare-768.webp 768w, /images/optimized/leia-healthcare-935.webp 935w',
    sizes: '(max-width: 640px) 90vw, 520px',
  },
};

export type MediaRegistryKey = keyof typeof mediaRegistry;

export function getMediaBinding(key: MediaRegistryKey): MediaBinding {
  return mediaRegistry[key];
}
