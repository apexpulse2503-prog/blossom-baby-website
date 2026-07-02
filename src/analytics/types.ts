export type AnalyticsEventName =
  | 'page_view'
  | 'hero_cta_click'
  | 'early_access_submit'
  | 'advertiser_submit'
  | 'healthcare_submit'
  | 'investor_submit'
  | 'contact_submit'
  | 'partner_submit'
  | 'language_change'
  | 'video_play'
  | 'cta_click'
  | 'button_click'
  | 'video_started'
  | 'video_finished'
  | 'article_read'
  | 'podcast_play'
  | 'faq_view'
  | 'knowledge_usage'
  | 'newsletter_signup'
  | 'form_started'
  | 'form_submitted'
  | 'registration_started'
  | 'registration_completed'
  | 'advertiser_application_started'
  | 'advertiser_application_completed'
  | 'media_kit_requested'
  | 'media_kit_download'
  | 'investor_deck_download'
  | 'investor_contact_requested'
  | 'social_click'
  | 'download'
  | 'language_changed'
  | 'scroll_depth'
  | 'exit_page'
  | 'session_duration'
  | 'repeat_visit'
  | 'conversion'
  | 'leia_question_asked'
  | 'leia_conversation_started'
  | 'leia_recommendation_used'
  | 'leia_voice_started'
  | 'leia_safety_intervention';

export type AnalyticsEvent = {
  id: string;
  name: AnalyticsEventName;
  occurredAt: string;
  anonymousId: string;
  sessionId: string;
  path: string;
  language: string;
  country?: string;
  trafficSource: string;
  properties: Record<string, unknown>;
};

export interface AnalyticsTransport {
  send(events: AnalyticsEvent[]): Promise<void>;
}

export interface AnalyticsService {
  readonly mode: 'disabled' | 'development' | 'production';
  track(name: AnalyticsEventName, properties?: Record<string, unknown>): void;
  flush(): Promise<void>;
}

export type AnalyticsProviderName = 'ga4' | 'gtm' | 'meta-pixel' | 'linkedin-insight' | 'x-pixel';

export type AnalyticsProviderConfiguration = {
  provider: AnalyticsProviderName;
  id: string;
  enabled: boolean;
  consentPurpose: 'analytics' | 'advertising';
};
