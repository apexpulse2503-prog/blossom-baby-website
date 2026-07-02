import { analyticsService } from '../analytics/service';

type MediaContext = {
  language?: string;
  country?: string;
  path?: string;
  source?: string;
};

export type MediaAnalyticsEvent = MediaContext & (
  | { name: 'video_view'; contentId: string }
  | { name: 'article_view'; contentId: string }
  | { name: 'podcast_play'; contentId: string }
  | { name: 'newsletter_subscription'; newsletter: string }
  | { name: 'social_click'; channel: string }
  | { name: 'media_click'; destination: string }
  | { name: 'ask_leia_submit'; mode: 'text' | 'voice' | 'video' }
);

export interface MediaAnalyticsAdapter {
  track(event: MediaAnalyticsEvent): void;
}

let adapter: MediaAnalyticsAdapter | null = null;

export function registerMediaAnalyticsAdapter(next: MediaAnalyticsAdapter) {
  adapter = next;
}

export function trackMediaEvent(event: MediaAnalyticsEvent) {
  const contextualEvent = {
    ...event,
    language:
      event.language ??
      (typeof document !== 'undefined' ? document.documentElement.lang : undefined),
    path:
      event.path ??
      (typeof window !== 'undefined' ? window.location.pathname : undefined),
  };
  adapter?.track(contextualEvent);
  const eventMap = {
    video_view: 'video_play',
    article_view: 'article_read',
    podcast_play: 'podcast_play',
    newsletter_subscription: 'newsletter_signup',
    social_click: 'social_click',
    media_click: 'button_click',
    ask_leia_submit: 'conversion',
  } as const;
  analyticsService.track(eventMap[event.name], contextualEvent);
}
