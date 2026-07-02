export const mediaKitSections = [
  'company-overview',
  'audience-statistics',
  'growth-metrics',
  'advertising-opportunities',
  'healthcare-opportunities',
  'partnership-opportunities',
  'investor-overview',
] as const;

export type MediaKitSection = (typeof mediaKitSections)[number];

export type MediaKit = {
  id: string;
  audience: 'advertiser' | 'healthcare' | 'partner' | 'investor' | 'press';
  locale: string;
  country?: string;
  sections: MediaKitSection[];
  assetId: string;
  version: number;
  approvedAt?: string;
  expiresAt?: string;
  status: 'draft' | 'approved' | 'archived';
};

export type MediaKitDownload = {
  id: string;
  mediaKitId: string;
  leadId?: string;
  anonymousId?: string;
  country?: string;
  source?: string;
  downloadedAt: string;
};
