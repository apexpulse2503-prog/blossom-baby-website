export type LearningSignal =
  | 'question-asked'
  | 'topic-viewed'
  | 'content-saved'
  | 'recommendation-used'
  | 'response-rated'
  | 'conversation-completed'
  | 'conversion';

export type LeiaLearningEvent = {
  id: string;
  signal: LearningSignal;
  anonymousId?: string;
  userId?: string;
  locale: string;
  country?: string;
  topic?: string;
  contentId?: string;
  value?: number;
  consentedForTraining: boolean;
  occurredAt: string;
};

export type TrainingDatasetRecord = {
  id: string;
  sourceEventIds: string[];
  locale: string;
  redactedInput: string;
  reviewedOutput?: string;
  qualityStatus: 'pending' | 'approved' | 'rejected';
  safetyReviewed: boolean;
  lineage: Record<string, string>;
};

export interface LearningEngine {
  ingest(event: LeiaLearningEvent): Promise<void>;
  aggregate(range: { from: string; to: string }): Promise<Record<string, number>>;
  createTrainingCandidate(eventIds: string[]): Promise<TrainingDatasetRecord>;
}
