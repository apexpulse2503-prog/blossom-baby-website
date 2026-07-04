export type SeoAnalyticsEvent =
  | {
      name: 'seo_page_view';
      language: string;
      country?: string;
      path: string;
      referrer?: string;
    }
  | {
      name: 'seo_conversion';
      language: string;
      country?: string;
      path: string;
      conversionType: string;
    };

export type SeoAnalyticsAdapter = {
  track(event: SeoAnalyticsEvent): void;
};

let adapter: SeoAnalyticsAdapter | null = null;

export function registerSeoAnalyticsAdapter(nextAdapter: SeoAnalyticsAdapter) {
  adapter = nextAdapter;
}

export function trackSeoEvent(event: SeoAnalyticsEvent) {
  adapter?.track(event);
}
