export type EarlyAccessStatus =
  | 'registered'
  | 'confirmation-pending'
  | 'confirmed'
  | 'waiting'
  | 'priority'
  | 'invited'
  | 'beta-active'
  | 'expired'
  | 'removed';

export type EarlyAccessRegistration = {
  id: string;
  leadId: string;
  country?: string;
  language: string;
  source: string;
  referralCode?: string;
  referralSource?: string;
  registrationOrder: number;
  queuePosition: number;
  priorityScore: number;
  priorityAccess: boolean;
  betaEligibility: 'unknown' | 'eligible' | 'ineligible' | 'review';
  newsletterStatus: 'not-subscribed' | 'pending' | 'subscribed' | 'unsubscribed';
  invitationStatus: 'not-invited' | 'queued' | 'invited' | 'accepted' | 'expired';
  status: EarlyAccessStatus;
  registeredAt: string;
  confirmedAt?: string;
  invitedAt?: string;
};

export interface EarlyAccessEngine {
  register(input: Omit<EarlyAccessRegistration, 'id' | 'registrationOrder' | 'queuePosition' | 'registeredAt'>): Promise<EarlyAccessRegistration>;
  confirm(registrationId: string, token: string): Promise<EarlyAccessRegistration>;
  recalculateQueue(country?: string): Promise<void>;
  invite(registrationIds: string[], campaignId: string): Promise<void>;
}

export const earlyAccessPolicy = {
  confirmationRequired: true,
  queuePositionIsApproximate: true,
  priorityFactors: ['verified-email', 'referrals', 'country-cohort', 'partner-status', 'beta-fit'],
  noPaidPriorityWithoutDisclosure: true,
  invitationBatchesAreIdempotent: true,
} as const;
