export const paymentProviders = [
  'stripe',
  'apple-pay',
  'google-pay',
  'paypal',
  'regional',
] as const;

export type PaymentProvider = (typeof paymentProviders)[number];

export type PaymentCustomer = {
  id: string;
  userId?: string;
  leadId?: string;
  country?: string;
  locale: string;
  providerReferences: Partial<Record<PaymentProvider, string>>;
};

export type PaymentIntent = {
  id: string;
  customerId: string;
  provider: PaymentProvider;
  amountMinor: number;
  currency: string;
  status: 'created' | 'requires-action' | 'processing' | 'succeeded' | 'failed' | 'cancelled' | 'refunded';
  idempotencyKey: string;
  createdAt: string;
};

export type Subscription = {
  id: string;
  customerId: string;
  productId: string;
  priceId: string;
  provider: PaymentProvider;
  status: 'trialing' | 'active' | 'past-due' | 'paused' | 'cancelled' | 'expired';
  currentPeriodStartsAt: string;
  currentPeriodEndsAt: string;
  cancelAtPeriodEnd: boolean;
};

export type Invoice = {
  id: string;
  customerId: string;
  subscriptionId?: string;
  number: string;
  amountDueMinor: number;
  amountPaidMinor: number;
  currency: string;
  status: 'draft' | 'open' | 'paid' | 'void' | 'uncollectible';
  dueAt?: string;
  paidAt?: string;
};

export interface PaymentGateway {
  createCustomer(customer: PaymentCustomer): Promise<PaymentCustomer>;
  createIntent(intent: PaymentIntent): Promise<{ clientToken: string }>;
  createSubscription(subscription: Subscription): Promise<Subscription>;
  cancelSubscription(id: string, atPeriodEnd: boolean): Promise<Subscription>;
}
