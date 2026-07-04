export type PersonalizedExperience = {
  welcome: string;
  suggestions: string[];
  learningPath: Array<{ topic: string; contentIds: string[]; order: number }>;
  contentFeedIds: string[];
  notificationTopics: string[];
  generatedAt: string;
  expiresAt: string;
};

export interface PersonalizationEngine {
  build(input: {
    userId?: string;
    anonymousId?: string;
    familyProfileId?: string;
    locale: string;
    country?: string;
    pagePath: string;
  }): Promise<PersonalizedExperience>;
}

export const personalizationPolicy = {
  consentRequiredForCrossSessionMemory: true,
  anonymousSessionPersonalizationAllowed: true,
  sensitiveAttributesExcluded: true,
  userCanInspectAndResetMemory: true,
  maximumMemoryRetentionDays: 365,
} as const;
