export type GenerationTask =
  | 'summary'
  | 'recommendation'
  | 'article-suggestion'
  | 'faq-suggestion'
  | 'topic-suggestion'
  | 'community-suggestion';

export type GenerationRequest = {
  task: GenerationTask;
  sourceIds: string[];
  locale: string;
  audience: string;
  instructions?: string;
};

export type GenerationResult = {
  id: string;
  task: GenerationTask;
  draft: string;
  sourceIds: string[];
  safetyStatus: 'pending' | 'approved' | 'rejected';
  editorialStatus: 'draft' | 'in-review' | 'approved' | 'published';
  modelVersion: string;
  promptVersion: string;
  generatedAt: string;
};

export interface LeiaContentGeneration {
  generate(request: GenerationRequest): Promise<GenerationResult>;
  approve(resultId: string, reviewerId: string): Promise<void>;
  reject(resultId: string, reviewerId: string, reason: string): Promise<void>;
}

export const generationPolicy = {
  neverAutoPublish: true,
  sourceGroundingRequired: true,
  safetyReviewRequired: true,
  medicalEditorialReviewRequired: true,
  preserveGenerationLineage: true,
} as const;
