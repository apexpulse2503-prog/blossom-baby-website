export const searchableEntities = [
  'article',
  'video',
  'faq',
  'healthcare-partner',
  'community-content',
  'user-profile',
] as const;

export type SearchableEntity = (typeof searchableEntities)[number];

export type SearchDocument = {
  id: string;
  entity: SearchableEntity;
  locale: string;
  country?: string;
  tenantId?: string;
  title: string;
  summary: string;
  body: string;
  tags: string[];
  url: string;
  visibility: 'public' | 'authenticated' | 'tenant' | 'private';
  publishedAt?: string;
};

export type SearchQuery = {
  text: string;
  locale: string;
  country?: string;
  entities?: SearchableEntity[];
  tenantId?: string;
  page: number;
  pageSize: number;
};

export interface UniversalSearch {
  search(query: SearchQuery): Promise<{ hits: SearchDocument[]; total: number; tookMs: number }>;
  index(document: SearchDocument): Promise<void>;
  remove(id: string): Promise<void>;
}
