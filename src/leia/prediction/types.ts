export type PredictionKind =
  | 'relevant-content'
  | 'likely-interests'
  | 'useful-topics'
  | 'likely-conversion'
  | 'likely-returning-user'
  | 'recommended-action'
  | 'family-insight';

export type LeiaPrediction = {
  id: string;
  kind: PredictionKind;
  subjectId: string;
  value: unknown;
  confidence: number;
  explanation: string;
  modelVersion: string;
  generatedAt: string;
  expiresAt: string;
};

export interface PredictionEngine {
  predict(kind: PredictionKind, features: Record<string, number | string | boolean>): Promise<LeiaPrediction>;
}

export const predictionPolicy = {
  minimumConfidenceForAction: 0.7,
  prohibitedFeatures: ['race', 'religion', 'sexual-orientation', 'precise-health-condition'],
  noMedicalDiagnosis: true,
  humanReviewForHealthcareIntelligence: true,
  explainabilityRequired: true,
} as const;
