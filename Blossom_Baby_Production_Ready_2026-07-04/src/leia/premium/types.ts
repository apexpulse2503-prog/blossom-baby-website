export const leiaPremiumCapabilities = [
  'unlimited-conversations',
  'advanced-recommendations',
  'personalized-plans',
  'priority-responses',
  'healthcare-assistance',
] as const;

export type LeiaPremiumCapability = (typeof leiaPremiumCapabilities)[number];

export type LeiaEntitlement = {
  accountId: string;
  capability: LeiaPremiumCapability;
  enabled: boolean;
  quota?: number;
  used?: number;
  renewsAt?: string;
};

export interface LeiaEntitlementService {
  list(accountId: string): Promise<LeiaEntitlement[]>;
  authorize(accountId: string, capability: LeiaPremiumCapability): Promise<boolean>;
  consume(accountId: string, capability: LeiaPremiumCapability, amount?: number): Promise<void>;
}
