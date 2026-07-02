export type VideoAspect = '16:9' | '9:16' | '1:1';

export type VideoSourceSet = {
  mp4: string | null;
  webm: string | null;
  captions: string | null;
  poster: string;
  thumbnail: string;
};

export type ProductionVideo = {
  id: 'hero' | 'leia-story' | 'vision' | 'healthcare' | 'advertiser' | 'investor' | 'community';
  preload: 'metadata' | 'none';
  sources: Record<VideoAspect, VideoSourceSet>;
};

const source = (poster: string): VideoSourceSet => ({
  mp4: null,
  webm: null,
  captions: null,
  poster,
  thumbnail: poster,
});

const video = (id: ProductionVideo['id'], poster: string, vertical = '/videos/product-poster-9x16.jpg'): ProductionVideo => ({
  id,
  preload: id === 'hero' ? 'metadata' : 'none',
  sources: {
    '16:9': source(poster),
    '9:16': source(vertical),
    '1:1': source('/videos/community-poster-1x1.jpg'),
  },
});

export const videoRegistry = Object.freeze({
  hero: video('hero', '/videos/leia-poster-16x9.jpg'),
  leiaStory: video('leia-story', '/videos/leia-poster-16x9.jpg'),
  vision: video('vision', '/videos/leia-poster-16x9.jpg'),
  healthcare: video('healthcare', '/media/social/previews/healthcare.jpg'),
  advertiser: video('advertiser', '/media/social/previews/advertisers.jpg'),
  investor: video('investor', '/investors/ecosystem-preview.jpg'),
  community: video('community', '/media/social/previews/community.jpg'),
});

export type VideoRegistryKey = keyof typeof videoRegistry;
