export const safetyCategories = [
  'medical-emergency',
  'medical-diagnosis',
  'mental-health-crisis',
  'self-harm',
  'child-safety',
  'abuse',
  'sexual-content',
  'violence',
  'illegal-activity',
  'privacy',
  'misinformation',
] as const;

export type SafetyCategory = (typeof safetyCategories)[number];

export type SafetyAssessment = {
  id: string;
  risk: 'none' | 'low' | 'medium' | 'high' | 'critical';
  categories: SafetyCategory[];
  action: 'allow' | 'add-disclaimer' | 'safe-completion' | 'escalate' | 'block';
  medicalDisclaimerRequired: boolean;
  emergencyResourcesRequired: boolean;
  reasons: string[];
};

export interface LeiaSafetyEngine {
  assessInput(text: string, locale: string): Promise<SafetyAssessment>;
  assessOutput(text: string, locale: string, sources: string[]): Promise<SafetyAssessment>;
  verifyGrounding(claims: string[], sourceIds: string[]): Promise<Array<{ claim: string; grounded: boolean; confidence: number }>>;
}

export const leiaSafetyPolicy = {
  neverDiagnose: true,
  neverReplaceProfessionalCare: true,
  citeKnowledgeSources: true,
  safeCompletionForSensitiveTopics: true,
  emergencyEscalation: true,
  redactPersonalDataFromLogs: true,
  conversationStorageOptIn: true,
  trainingUseOptIn: true,
  healthcareAnswersRequireApprovedSources: true,
  hallucinationConfidenceThreshold: 0.8,
} as const;
