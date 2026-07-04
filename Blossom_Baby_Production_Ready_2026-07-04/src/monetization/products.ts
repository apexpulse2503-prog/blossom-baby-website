export const monetizationProducts = [
  'premium-membership',
  'premium-content',
  'advertising-platform',
  'healthcare-listing',
  'sponsored-content',
  'marketplace-listing',
  'subscription-plan',
  'course',
  'digital-product',
] as const;

export type MonetizationProduct = (typeof monetizationProducts)[number];

export type ProductDefinition = {
  id: string;
  kind: MonetizationProduct;
  name: string;
  status: 'draft' | 'active' | 'paused' | 'retired';
  countries: string[];
  locales: string[];
  priceIds: string[];
  entitlementKeys: string[];
  taxCategory?: string;
};

export type PriceDefinition = {
  id: string;
  productId: string;
  currency: string;
  amountMinor: number;
  billing: 'one-time' | 'monthly' | 'annual' | 'usage';
  country?: string;
  providerPriceReferences: Record<string, string>;
  active: boolean;
};
