export const knowledgeCategories = [
  'pregnancy',
  'baby-development',
  'motherhood',
  'healthcare',
  'nutrition',
  'sleep',
  'mental-health',
  'family',
  'community',
  'technology',
  'ai',
] as const;

export type KnowledgeCategory = (typeof knowledgeCategories)[number] | string;

export type KnowledgeSource = {
  id: string;
  category: KnowledgeCategory;
  locale: string;
  title: string;
  sourceType: 'article' | 'faq' | 'video-transcript' | 'podcast-transcript' | 'policy' | 'clinical-reference';
  canonicalUrl?: string;
  author?: string;
  reviewedBy?: string;
  reviewedAt?: string;
  nextReviewAt?: string;
  evidenceLevel: 'editorial' | 'expert-reviewed' | 'clinical-guideline' | 'official-policy';
  status: 'draft' | 'approved' | 'expired' | 'archived';
  checksum: string;
};

export type KnowledgeChunk = {
  id: string;
  sourceId: string;
  locale: string;
  text: string;
  tokenCount: number;
  embeddingReference: string;
  metadata: Record<string, unknown>;
};

export interface KnowledgeEngine {
  retrieve(input: {
    query: string;
    locale: string;
    categories?: KnowledgeCategory[];
    limit: number;
  }): Promise<Array<{ source: KnowledgeSource; chunk: KnowledgeChunk; score: number }>>;
}
