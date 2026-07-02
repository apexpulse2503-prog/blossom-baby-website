export const memoryKinds = [
  'language',
  'country',
  'topic-interest',
  'frequent-question',
  'preferred-content',
  'saved-article',
  'saved-video',
  'interaction',
  'family-profile-reference',
] as const;

export type LeiaMemoryKind = (typeof memoryKinds)[number];

export type LeiaMemory = {
  id: string;
  userId?: string;
  anonymousId?: string;
  familyProfileId?: string;
  kind: LeiaMemoryKind;
  encryptedValue: string;
  confidence: number;
  source: 'explicit' | 'inferred' | 'imported';
  consentVersion: string;
  createdAt: string;
  updatedAt: string;
  expiresAt?: string;
};

export interface MemoryEngine {
  remember(memory: LeiaMemory): Promise<void>;
  recall(input: {
    userId?: string;
    anonymousId?: string;
    kinds?: LeiaMemoryKind[];
    limit: number;
  }): Promise<LeiaMemory[]>;
  forget(input: { userId?: string; anonymousId?: string; memoryId?: string }): Promise<void>;
}
