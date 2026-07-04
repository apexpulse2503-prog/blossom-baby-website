export type LaunchDashboard = {
  range: { from: string; to: string };
  earlyAccess: {
    registrations: number;
    confirmed: number;
    invited: number;
    betaActive: number;
    conversionRate: number;
  };
  countries: Array<{ country: string; registrations: number; traffic: number; conversionRate: number }>;
  languages: Array<{ language: string; registrations: number; conversionRate: number }>;
  referrals: { codes: number; clicks: number; confirmed: number; conversionRate: number };
  traffic: { visitors: number; sources: Array<{ source: string; visitors: number; registrations: number }> };
  newsletters: { subscribers: number; growth: number; byType: Array<{ type: string; subscribers: number }> };
  partners: { healthcare: number; advertisers: number; investors: number; qualified: number };
  social: Array<{ source: string; visits: number; registrations: number; conversionRate: number }>;
  revenue: { grossMinor: number; netMinor: number; recurringMinor: number; currency: string };
};

export type CountryDashboard = {
  country: string;
  range: { from: string; to: string };
  registrations: number;
  partners: number;
  healthcareProviders: number;
  advertisers: number;
  traffic: number;
  grossRevenueMinor: number;
  currency: string;
  conversionRate: number;
};
