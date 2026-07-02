export const advertisingFormats = [
  'native-ad',
  'premium-banner',
  'ai-smart-ad',
  'emotional-ad',
  'interactive-ad',
  'healthcare-ad',
  'marketplace-ad',
  'sponsored-content',
  'video-ad',
] as const;

export type AdvertisingFormat = (typeof advertisingFormats)[number];

export type AdvertisingCampaign = {
  id: string;
  advertiserLeadId: string;
  format: AdvertisingFormat;
  countries: string[];
  locales: string[];
  startsAt: string;
  endsAt: string;
  budgetMinor: number;
  currency: string;
  targeting: Record<string, unknown>;
  status: 'draft' | 'review' | 'approved' | 'active' | 'paused' | 'completed' | 'rejected';
  safetyReviewStatus: 'pending' | 'approved' | 'rejected';
};

export const advertisingSafetyPolicy = {
  healthcareAdsRequireReview: true,
  childDirectedTargetingProhibited: true,
  sensitiveHealthTargetingProhibited: true,
  sponsoredContentDisclosureRequired: true,
  aiAdExplanationRequired: true,
  frequencyCapsRequired: true,
} as const;
