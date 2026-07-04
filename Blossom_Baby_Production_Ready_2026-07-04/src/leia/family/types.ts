export const familyProfileKinds = [
  'pregnancy',
  'baby',
  'mother',
  'father',
  'family',
  'child',
] as const;

export type FamilyProfileKind = (typeof familyProfileKinds)[number];

export type LeiaFamilyProfile = {
  id: string;
  accountId: string;
  kind: FamilyProfileKind;
  displayName?: string;
  encryptedAttributes: string;
  currentJourneyStage?: string;
  locale: string;
  consentVersion: string;
  createdAt: string;
  updatedAt: string;
};

export interface FamilyProfileService {
  create(profile: LeiaFamilyProfile): Promise<LeiaFamilyProfile>;
  list(accountId: string): Promise<LeiaFamilyProfile[]>;
  update(id: string, encryptedAttributes: string): Promise<LeiaFamilyProfile>;
  remove(id: string): Promise<void>;
}
