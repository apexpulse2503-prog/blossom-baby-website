import type { ConsentPurpose } from './types';

export const consentStorageKey = 'blossom-baby-consent';
export const consentPolicyVersion = 'rc2-1';

export const requiredConsentPurposes: ConsentPurpose[] = ['essential', 'privacy'];
export const optionalConsentPurposes: ConsentPurpose[] = [
  'marketing',
  'newsletter',
  'advertising',
  'analytics',
  'medical',
];
