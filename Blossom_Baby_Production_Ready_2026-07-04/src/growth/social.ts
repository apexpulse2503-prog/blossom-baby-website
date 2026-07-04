export const socialGrowthSources = [
  'instagram',
  'tiktok',
  'youtube',
  'telegram',
  'facebook',
  'linkedin',
  'referral',
] as const;

export type SocialGrowthSource = (typeof socialGrowthSources)[number];

export type SocialGrowthMetric = {
  source: SocialGrowthSource;
  country?: string;
  period: { from: string; to: string };
  visits: number;
  registrations: number;
  referrals: number;
  conversions: number;
  conversionRate: number;
};
