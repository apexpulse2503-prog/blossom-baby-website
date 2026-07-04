import type { SearchableEntity } from '../../search/types';

export type LeiaSearchQuery = {
  text: string;
  locale: string;
  country?: string;
  entities?: SearchableEntity[];
  pageContext?: string;
  familyProfileId?: string;
  semantic: boolean;
  limit: number;
};

export type LeiaSearchResult = {
  id: string;
  entity: SearchableEntity;
  title: string;
  summary: string;
  url: string;
  score: number;
  reason: string;
  highlights: string[];
};

export interface LeiaSmartSearch {
  search(query: LeiaSearchQuery): Promise<LeiaSearchResult[]>;
  suggest(input: { prefix: string; locale: string; limit: number }): Promise<string[]>;
}
