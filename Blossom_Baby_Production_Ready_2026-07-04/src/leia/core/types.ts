export const leiaModules = [
  'intelligence-core',
  'conversation-engine',
  'memory-engine',
  'recommendation-engine',
  'knowledge-engine',
  'prediction-engine',
  'learning-engine',
  'analytics-engine',
  'multilingual-engine',
  'voice-engine',
] as const;

export type LeiaModule = (typeof leiaModules)[number];
export type LeiaCapability =
  | 'assistant'
  | 'guide'
  | 'teacher'
  | 'companion'
  | 'navigator'
  | 'knowledge-engine'
  | 'family-ecosystem-manager';

export type LeiaRequestContext = {
  requestId: string;
  conversationId?: string;
  anonymousId?: string;
  userId?: string;
  tenantId?: string;
  locale: string;
  country?: string;
  page: {
    path: string;
    kind: 'home' | 'healthcare' | 'pregnancy' | 'article' | 'community' | 'knowledge' | 'media' | 'other';
    contentId?: string;
    title?: string;
    tags: string[];
  };
  familyProfileIds: string[];
  consent: {
    personalization: boolean;
    analytics: boolean;
    conversationStorage: boolean;
    training: boolean;
  };
};

export type LeiaResponseMetadata = {
  modelProvider: string;
  modelVersion: string;
  promptVersion: string;
  knowledgeSourceIds: string[];
  safetyDecisionId: string;
  cached: boolean;
  latencyMs: number;
};

export interface LeiaIntelligenceCore {
  execute<TInput, TOutput>(
    module: LeiaModule,
    input: TInput,
    context: LeiaRequestContext,
  ): Promise<{ output: TOutput; metadata: LeiaResponseMetadata }>;
}
