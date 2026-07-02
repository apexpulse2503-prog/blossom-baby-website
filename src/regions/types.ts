export type CountryConfiguration = {
  countryCode: string;
  regionCode: string;
  enabled: boolean;
  defaultLocale: string;
  supportedLocales: string[];
  supportedCurrencies: string[];
  timezone: string;
  legalDocumentSet: string;
  contentVariant?: string;
  partnershipProgram?: string;
  campaignRestrictions: string[];
};

export type RegionalCampaign = {
  id: string;
  regionCode: string;
  countries: string[];
  locales: string[];
  campaignType: 'acquisition' | 'referral' | 'newsletter' | 'partner' | 'advertiser' | 'healthcare';
  status: 'draft' | 'approved' | 'active' | 'paused' | 'completed';
  startsAt: string;
  endsAt: string;
};

export const expansionTargets = {
  countries: 100,
  languages: 20,
  regionalContent: true,
  regionalPartnerships: true,
  regionalCampaigns: true,
  localPaymentsReady: true,
} as const;
