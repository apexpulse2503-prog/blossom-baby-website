import type { BaseMediaItem, PodcastEpisode, VideoItem } from './types';

type CatalogMediaItem = BaseMediaItem & Partial<Pick<VideoItem, 'kind' | 'mediaUrl'>> &
  Partial<Pick<PodcastEpisode, 'audioUrl'>>;

export type MediaPresentationState =
  | 'editorial'
  | 'coming-soon'
  | 'planned-episode'
  | 'ready';

export function isSafeLocalMediaPath(value?: string | null): value is string {
  return Boolean(
    value &&
      value.startsWith('/media/') &&
      !value.includes('..') &&
      !value.startsWith('//'),
  );
}

export function resolveMediaAsset(item: CatalogMediaItem) {
  const thumbnailUrl =
    item.assetStatus === 'ready' && isSafeLocalMediaPath(item.thumbnail)
      ? item.thumbnail
      : null;
  const mediaUrl =
    item.assetStatus === 'ready' && isSafeLocalMediaPath(item.mediaUrl)
      ? item.mediaUrl
      : null;
  const audioUrl =
    item.assetStatus === 'ready' && isSafeLocalMediaPath(item.audioUrl)
      ? item.audioUrl
      : null;

  let state: MediaPresentationState = 'editorial';
  if (item.kind === 'video' || item.kind === 'short') {
    state = item.status === 'published' && mediaUrl ? 'ready' : 'coming-soon';
  } else if (item.kind === 'podcast') {
    state = item.status === 'published' && audioUrl ? 'ready' : 'planned-episode';
  }

  return { state, thumbnailUrl, mediaUrl, audioUrl };
}
