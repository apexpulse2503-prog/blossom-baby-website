export type PublicationSlotStatus = 'planned' | 'ready';

export type PublicationSlot = {
  id:
    | 'hero-video'
    | 'leia-videos'
    | 'podcast-episodes'
    | 'knowledge-articles'
    | 'community-stories'
    | 'healthcare-partners'
    | 'advertiser-cases';
  status: PublicationSlotStatus;
  assetPath: string | null;
  source: string;
  requiresReview: boolean;
};

export const publicationSlots: readonly PublicationSlot[] = [
  {
    id: 'hero-video',
    status: 'planned',
    assetPath: null,
    source: 'public/media/website/hero/',
    requiresReview: true,
  },
  {
    id: 'leia-videos',
    status: 'planned',
    assetPath: null,
    source: 'public/media/leia/videos/',
    requiresReview: true,
  },
  {
    id: 'podcast-episodes',
    status: 'planned',
    assetPath: null,
    source: 'public/media/leia/podcast/',
    requiresReview: true,
  },
  {
    id: 'knowledge-articles',
    status: 'ready',
    assetPath: null,
    source: 'scripts/seo-content.json',
    requiresReview: true,
  },
  {
    id: 'community-stories',
    status: 'planned',
    assetPath: null,
    source: 'public/media/website/community/',
    requiresReview: true,
  },
  {
    id: 'healthcare-partners',
    status: 'planned',
    assetPath: null,
    source: 'public/media/website/healthcare/',
    requiresReview: true,
  },
  {
    id: 'advertiser-cases',
    status: 'planned',
    assetPath: null,
    source: 'public/media/website/advertisers/',
    requiresReview: true,
  },
] as const;

export function getPublicationSlot(id: PublicationSlot['id']) {
  return publicationSlots.find((slot) => slot.id === id);
}
