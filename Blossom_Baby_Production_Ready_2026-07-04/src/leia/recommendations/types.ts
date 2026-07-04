export const recommendationKinds = [
  'article',
  'video',
  'podcast',
  'knowledge-topic',
  'healthcare-page',
  'community-page',
  'future-feature',
] as const;

export type RecommendationKind = (typeof recommendationKinds)[number];

export type LeiaRecommendation = {
  id: string;
  kind: RecommendationKind;
  targetId: string;
  url: string;
  title: string;
  reason: string;
  score: number;
  locale: string;
  generatedAt: string;
  expiresAt: string;
  modelVersion: string;
};

export interface RecommendationEngine {
  generate(input: {
    userId?: string;
    anonymousId?: string;
    familyProfileId?: string;
    pagePath: string;
    locale: string;
    limit: number;
  }): Promise<LeiaRecommendation[]>;
  recordOutcome(recommendationId: string, outcome: 'viewed' | 'clicked' | 'saved' | 'dismissed' | 'converted'): Promise<void>;
}
