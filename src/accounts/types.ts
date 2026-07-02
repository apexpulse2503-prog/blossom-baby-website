export type SubscriptionStatus = 'free' | 'trial' | 'premium' | 'partner' | 'suspended' | 'cancelled';

export type UserAccount = {
  id: string;
  tenantId?: string;
  displayName?: string;
  locale: string;
  country?: string;
  timezone?: string;
  preferences: Record<string, unknown>;
  notificationSettings: Record<string, boolean>;
  privacySettings: Record<string, boolean>;
  subscriptionStatus: SubscriptionStatus;
  createdAt: string;
  updatedAt: string;
};

export type AccountActivity = {
  id: string;
  userId: string;
  type: string;
  occurredAt: string;
  metadata: Record<string, unknown>;
};

export type FamilyProfile = {
  id: string;
  accountId: string;
  relationship: 'self' | 'partner' | 'child' | 'caregiver' | 'other';
  encryptedProfile: string;
  createdAt: string;
};

export interface AccountRepository {
  get(userId: string): Promise<UserAccount | null>;
  update(userId: string, patch: Partial<UserAccount>): Promise<UserAccount>;
  listActivity(userId: string): Promise<AccountActivity[]>;
  listFamilyProfiles(userId: string): Promise<FamilyProfile[]>;
}
