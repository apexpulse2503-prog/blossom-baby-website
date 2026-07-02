import type { SeoAnalyticsAdapter, SeoAnalyticsEvent } from './analytics';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function createGoogleAnalyticsAdapter(): SeoAnalyticsAdapter {
  return {
    track(event: SeoAnalyticsEvent) {
      if (typeof window.gtag !== 'function') return;
      const { name, ...parameters } = event;
      window.gtag('event', name, parameters);
    },
  };
}

export function prepareGoogleAnalytics(measurementId: string) {
  if (!measurementId || typeof document === 'undefined') return;
  window.dataLayer = window.dataLayer ?? [];
  window.gtag =
    window.gtag ??
    function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
}
