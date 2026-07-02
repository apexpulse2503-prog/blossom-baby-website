export type MediaCategory = string;

export type MediaStatus = 'draft' | 'scheduled' | 'published' | 'archived';
export type MediaAssetStatus = 'planned' | 'ready';

export type Engagement = {
  commentsEnabled: boolean;
  likesEnabled: boolean;
  sharesEnabled: boolean;
  bookmarksEnabled: boolean;
  userProfilesEnabled: boolean;
};

export type BaseMediaItem = {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: MediaCategory;
  tags: string[];
  locale: string;
  status: MediaStatus;
  assetStatus: MediaAssetStatus;
  publishedAt?: string;
  thumbnail?: string;
  engagement: Engagement;
};

export type VideoItem = BaseMediaItem & {
  kind: 'video' | 'short';
  durationSeconds?: number;
  externalId?: string;
  provider?: 'youtube' | 'instagram' | 'tiktok' | 'internal';
  mediaUrl?: string;
  featured?: boolean;
  trending?: boolean;
};

export type PodcastEpisode = BaseMediaItem & {
  kind: 'podcast';
  durationSeconds?: number;
  audioUrl?: string;
  episodeNumber?: number;
  seasonNumber?: number;
};

export type LeiaArticle = BaseMediaItem & {
  kind: 'article';
  authorId: string;
  readingTimeMinutes: number;
  bodySource: string;
  relatedIds: string[];
};

export type SocialProofMetric =
  | 'followers'
  | 'subscribers'
  | 'countries'
  | 'communityMembers'
  | 'videosPublished'
  | 'questionsAnswered'
  | 'healthcarePartners';
