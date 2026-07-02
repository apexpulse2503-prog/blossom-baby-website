export const privacyRequestTypes = [
  'access',
  'export',
  'rectification',
  'restriction',
  'objection',
  'removal',
  'account-deletion',
] as const;

export type PrivacyRequestType = (typeof privacyRequestTypes)[number];

export type PrivacyRequest = {
  id: string;
  userId?: string;
  emailHash?: string;
  tenantId?: string;
  jurisdiction: 'gdpr' | 'ccpa' | 'other';
  type: PrivacyRequestType;
  status: 'received' | 'identity-verification' | 'processing' | 'completed' | 'rejected';
  requestedAt: string;
  dueAt: string;
  completedAt?: string;
  evidence: Record<string, unknown>;
};

export type PrivacyPreference = {
  userId?: string;
  anonymousId?: string;
  locale: string;
  policyVersion: string;
  purposes: Record<string, 'granted' | 'denied' | 'unset'>;
  updatedAt: string;
};

export interface PrivacyService {
  createRequest(request: PrivacyRequest): Promise<void>;
  exportData(requestId: string): Promise<{ downloadUrl: string; expiresAt: string }>;
  deleteAccount(requestId: string): Promise<void>;
  updatePreferences(preferences: PrivacyPreference): Promise<void>;
}
