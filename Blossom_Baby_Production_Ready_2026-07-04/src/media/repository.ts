import type { LeiaArticle, PodcastEpisode, VideoItem } from './types';
import { getRuntimeLocale, tr } from '../localization/runtime';
import { productionConfig } from '../config/production.config';

export interface LeiaMediaRepository {
  listVideos(): Promise<VideoItem[]>;
  listShorts(): Promise<VideoItem[]>;
  listPodcasts(): Promise<PodcastEpisode[]>;
  listArticles(): Promise<LeiaArticle[]>;
}

const engagement = {
  commentsEnabled: false,
  likesEnabled: false,
  sharesEnabled: false,
  bookmarksEnabled: false,
  userProfilesEnabled: false,
};

const video = (
  id: string,
  category: string,
  featured = false,
): VideoItem => ({
  id: `video-${id}`,
  slug: id,
  kind: 'video',
  title: tr(`phase4.media.videos.${id}.title`),
  description: tr(`phase4.media.videos.${id}.description`),
  category,
  tags: [category, 'leia', 'coming-soon'],
  locale: getRuntimeLocale(),
  status: 'scheduled',
  assetStatus: 'planned',
  provider: 'internal',
  featured,
  engagement,
});

const short = (id: string, category: string): VideoItem => ({
  ...video(id, category),
  id: `short-${id}`,
  kind: 'short',
  title: tr(`phase4.media.shorts.${id}.title`),
  description: tr(`phase4.media.shorts.${id}.description`),
  tags: [category, 'leia-short', 'coming-soon'],
});

const podcast = (id: string, episodeNumber: number): PodcastEpisode => ({
  id: `podcast-${id}`,
  slug: id,
  kind: 'podcast',
  title: tr(`phase4.media.podcasts.${id}.title`),
  description: tr(`phase4.media.podcasts.${id}.description`),
  category: 'family',
  tags: ['podcast', 'leia', 'coming-soon'],
  locale: getRuntimeLocale(),
  status: 'scheduled',
  assetStatus: 'planned',
  episodeNumber,
  seasonNumber: 1,
  engagement,
});

const leiaArticle = (id: string, category: string): LeiaArticle => ({
  id: `leia-article-${id}`,
  slug: id,
  kind: 'article',
  title: tr(`phase4.media.articles.${id}.title`),
  description: tr(`phase4.media.articles.${id}.description`),
  bodySource: tr(`phase4.media.articles.${id}.body`),
  category,
  tags: [category, 'leia', 'editorial'],
  locale: getRuntimeLocale(),
  status: 'published',
  assetStatus: 'planned',
  authorId: 'blossom-baby-editorial',
  readingTimeMinutes: 3,
  relatedIds: [],
  engagement,
});

export const mediaCatalog: {
  videos: VideoItem[];
  shorts: VideoItem[];
  podcasts: PodcastEpisode[];
  articles: LeiaArticle[];
} = {
  videos: [
    video('newborn-sleep-signals', 'sleep', true),
    video('pregnancy-questions', 'pregnancy'),
    video('maternal-recovery', 'motherhood'),
    video('flexible-family-routines', 'family'),
    video('professional-care-signals', 'healthcare'),
    video('connected-family-journey', 'technology'),
  ],
  shorts: [
    short('why-newborns-cry', 'baby-care'),
    short('pregnancy-myths', 'pregnancy'),
    short('what-leia-is-learning', 'ai'),
    short('baby-sleep-signals', 'sleep'),
    short('mom-recovery', 'motherhood'),
    short('family-routines', 'family'),
    short('when-to-call-a-doctor', 'healthcare'),
    short('connected-journey', 'technology'),
  ],
  podcasts: [
    podcast('welcome-to-blossom-baby', 1),
    podcast('what-leia-is-learning', 2),
    podcast('pregnancy-without-panic', 3),
    podcast('first-weeks-with-baby', 4),
    podcast('supporting-mothers', 5),
    podcast('building-family-ecosystem', 6),
  ],
  articles: [
    leiaArticle('who-is-leia', 'ai'),
    leiaArticle('what-leia-can-and-cannot-do', 'ai'),
    leiaArticle('trusted-sources', 'technology'),
    leiaArticle('why-leia-does-not-replace-doctors', 'healthcare'),
    leiaArticle('how-leia-supports-families', 'family'),
    leiaArticle('future-of-blossom-baby-media', 'technology'),
  ],
};

export const localLeiaMediaRepository: LeiaMediaRepository = {
  async listVideos() {
    return mediaCatalog.videos.filter(({ status }) => status === 'published' || status === 'scheduled');
  },
  async listShorts() {
    return mediaCatalog.shorts.filter(({ status }) => status === 'published' || status === 'scheduled');
  },
  async listPodcasts() {
    return mediaCatalog.podcasts.filter(({ status }) => status === 'published' || status === 'scheduled');
  },
  async listArticles() {
    return mediaCatalog.articles.filter(({ status }) => status === 'published');
  },
};

type ApiCollection<T> = {
  data?: {
    items?: T[];
  };
};

export class HttpLeiaMediaRepository implements LeiaMediaRepository {
  constructor(private readonly endpoint: string) {}

  private async list<T>(path: string) {
    const response = await fetch(`${this.endpoint}${path}`);
    if (!response.ok) throw new Error(`Media request failed: ${path}`);
    const payload = (await response.json()) as ApiCollection<T>;
    return payload.data?.items ?? [];
  }

  listVideos() {
    return this.list<VideoItem>('/videos');
  }

  async listShorts() {
    const videos = await this.list<VideoItem>('/videos?tag=short');
    return videos.map((video) => ({ ...video, kind: 'short' as const }));
  }

  listPodcasts() {
    return this.list<PodcastEpisode>('/podcasts');
  }

  listArticles() {
    return this.list<LeiaArticle>('/articles?category=leia');
  }
}

export function createLeiaMediaRepository(): LeiaMediaRepository {
  const origin = productionConfig.api.origin;
  if (!origin) return localLeiaMediaRepository;
  const base = origin.replace(/\/$/, '');
  return new HttpLeiaMediaRepository(/\/api\/v1$/.test(base) ? base : `${base}/api/v1`);
}
