export const featureKeys = [
  'community',
  'ask-leia',
  'podcast',
  'healthcare-directory',
  'advertising-platform',
  'premium-features',
  'marketplace',
  'appointments',
  'telemedicine',
  'ai-consultations',
  'courses',
  'events',
  'subscriptions',
  'premium-services',
  'healthcare-marketplace',
  'advertising-marketplace',
  'community-platform',
  'leia-desktop-floating-button',
  'leia-mobile-floating-button',
  'leia-footer-widget',
  'leia-header-widget',
  'leia-inline-widget',
  'leia-cta-widget',
  'leia-context-widget',
  'leia-voice',
  'leia-video-response',
  'leia-personalization',
  'referral-program',
  'waitlist-position',
  'beta-invitations',
  'premium-membership',
  'payments',
  'advertiser-dashboard',
  'healthcare-partner-dashboard',
  'investor-data-room',
] as const;

export type FeatureKey = (typeof featureKeys)[number];

export type FeatureFlag = {
  key: FeatureKey;
  enabled: boolean;
  environments: string[];
  countries?: string[];
  locales?: string[];
  tenants?: string[];
  rolloutPercent: number;
  startsAt?: string;
  endsAt?: string;
};

export type FeatureContext = {
  environment: string;
  anonymousId?: string;
  userId?: string;
  country?: string;
  locale?: string;
  tenantId?: string;
};

export interface FeatureFlagService {
  isEnabled(key: FeatureKey, context: FeatureContext): Promise<boolean>;
  list(context: FeatureContext): Promise<Record<FeatureKey, boolean>>;
}

export const defaultFeatureFlags: FeatureFlag[] = featureKeys.map((key) => ({
  key,
  enabled: ['community', 'ask-leia', 'podcast'].includes(key),
  environments: ['development', 'staging', 'production'],
  rolloutPercent: 100,
}));
