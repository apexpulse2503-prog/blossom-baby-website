export type RevenueSource =
  | 'premium-membership'
  | 'premium-content'
  | 'advertising'
  | 'healthcare-listing'
  | 'sponsored-content'
  | 'marketplace'
  | 'course'
  | 'digital-product';

export type RevenueRecord = {
  id: string;
  source: RevenueSource;
  country?: string;
  region?: string;
  tenantId?: string;
  customerId: string;
  paymentIntentId?: string;
  invoiceId?: string;
  grossMinor: number;
  refundsMinor: number;
  taxMinor: number;
  feesMinor: number;
  netMinor: number;
  currency: string;
  recognizedAt: string;
};

export type RevenueDashboard = {
  range: { from: string; to: string };
  grossMinor: number;
  netMinor: number;
  recurringMinor: number;
  refundsMinor: number;
  activeSubscriptions: number;
  trialConversions: number;
  bySource: Array<{ source: RevenueSource; amountMinor: number }>;
  byCountry: Array<{ country: string; amountMinor: number }>;
  currencies: Array<{ currency: string; amountMinor: number }>;
};

export const revenuePolicy = {
  providerEventsAreSourceOfTruth: true,
  doubleEntryLedgerRecommended: true,
  immutableFinancialEvents: true,
  currencyAmountsStoredInMinorUnits: true,
  noUnsourcedRevenueMetrics: true,
} as const;
