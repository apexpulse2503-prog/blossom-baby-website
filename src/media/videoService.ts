import type { ProductionVideo, VideoAspect, VideoSourceSet } from './videoRegistry';

export type VideoPlaybackState = 'poster' | 'loading' | 'playing' | 'error';

export function isLocalPublicAsset(path: string | null): path is string {
  return Boolean(path && path.startsWith('/') && !path.startsWith('//') && !path.includes('..'));
}

export function resolveVideo(video: ProductionVideo, aspect: VideoAspect): VideoSourceSet & { available: boolean } {
  const selected = video.sources[aspect];
  return {
    ...selected,
    mp4: isLocalPublicAsset(selected.mp4) ? selected.mp4 : null,
    webm: isLocalPublicAsset(selected.webm) ? selected.webm : null,
    captions: isLocalPublicAsset(selected.captions) ? selected.captions : null,
    available: isLocalPublicAsset(selected.mp4) || isLocalPublicAsset(selected.webm),
  };
}
