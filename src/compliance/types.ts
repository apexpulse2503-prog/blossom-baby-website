export const consentPurposes = [
  'essential',
  'privacy',
  'marketing',
  'newsletter',
  'advertising',
  'analytics',
  'medical',
] as const;

export type ConsentPurpose = (typeof consentPurposes)[number];

export type ConsentStatus = 'granted' | 'denied' | 'unset';

export type ConsentDecision = {
  status: ConsentStatus;
  updatedAt: string | null;
};

export type ConsentRecord = {
  version: string;
  locale: string;
  decisions: Record<ConsentPurpose, ConsentDecision>;
};

export type ConsentUpdate = Partial<Record<ConsentPurpose, ConsentStatus>>;
