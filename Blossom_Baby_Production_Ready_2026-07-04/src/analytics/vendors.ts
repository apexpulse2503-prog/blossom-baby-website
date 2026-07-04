export type TrackingVendor =
  | 'ga4'
  | 'google-tag-manager'
  | 'google-ads'
  | 'meta-pixel'
  | 'tiktok-pixel'
  | 'linkedin-insight'
  | 'x-pixel'
  | 'pinterest-tag'
  | 'future-ad-platform';

export type TrackingVendorConfig = {
  vendor: TrackingVendor;
  id: string;
  enabled: boolean;
  consentPurpose: 'analytics' | 'advertising';
};

const env = import.meta.env;

export const trackingVendors: TrackingVendorConfig[] = [
  { vendor: 'ga4', id: env.VITE_GA_ID?.trim() ?? '', enabled: Boolean(env.VITE_GA_ID?.trim()), consentPurpose: 'analytics' },
  { vendor: 'google-tag-manager', id: env.VITE_GTM_ID?.trim() ?? '', enabled: Boolean(env.VITE_GTM_ID?.trim()), consentPurpose: 'analytics' },
  { vendor: 'meta-pixel', id: env.VITE_META_PIXEL_ID?.trim() ?? '', enabled: Boolean(env.VITE_META_PIXEL_ID?.trim()), consentPurpose: 'advertising' },
  { vendor: 'linkedin-insight', id: env.VITE_LINKEDIN_PIXEL_ID?.trim() ?? '', enabled: Boolean(env.VITE_LINKEDIN_PIXEL_ID?.trim()), consentPurpose: 'advertising' },
  { vendor: 'x-pixel', id: env.VITE_X_PIXEL_ID?.trim() ?? '', enabled: Boolean(env.VITE_X_PIXEL_ID?.trim()), consentPurpose: 'advertising' },
];

export interface TrackingVendorAdapter {
  load(config: TrackingVendorConfig): Promise<void>;
  track(name: string, properties: Record<string, unknown>): void;
}

export type AnalyticsDataSource =
  | 'first-party-events'
  | 'google-analytics-4'
  | 'google-search-console'
  | 'google-ads';

export const analyticsDataSources: AnalyticsDataSource[] = [
  'first-party-events',
  'google-analytics-4',
  'google-search-console',
  'google-ads',
];

const adapters = new Map<TrackingVendor, TrackingVendorAdapter>();

export function registerTrackingVendor(
  vendor: TrackingVendor,
  adapter: TrackingVendorAdapter,
) {
  adapters.set(vendor, adapter);
}

export async function loadEnabledTrackingVendors(
  consent: { analytics: boolean; advertising: boolean },
) {
  const enabled = trackingVendors.filter(
    (config) => config.enabled && consent[config.consentPurpose],
  );
  await Promise.all(
    enabled.map(async (config) => {
      const adapter = adapters.get(config.vendor);
      if (adapter) await adapter.load(config);
    }),
  );
}

export function trackWithEnabledVendors(
  name: string,
  properties: Record<string, unknown>,
) {
  trackingVendors
    .filter(({ enabled }) => enabled)
    .forEach(({ vendor }) => adapters.get(vendor)?.track(name, properties));
}
