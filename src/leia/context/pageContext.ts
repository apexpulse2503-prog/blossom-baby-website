import type { LeiaRequestContext } from '../core/types';

export function resolveLeiaPageContext(path: string): LeiaRequestContext['page'] {
  if (path.includes('/healthcare')) return { path, kind: 'healthcare', tags: ['healthcare'] };
  if (path.includes('/knowledge/pregnancy') || path.includes('/blog/pregnancy')) {
    return { path, kind: 'pregnancy', tags: ['pregnancy'] };
  }
  if (path.includes('/knowledge/') || path.includes('/blog/')) {
    return { path, kind: 'article', tags: ['article'] };
  }
  if (path.includes('/community')) return { path, kind: 'community', tags: ['community'] };
  if (path.includes('/knowledge')) return { path, kind: 'knowledge', tags: ['knowledge'] };
  if (path.includes('/leia')) return { path, kind: 'media', tags: ['leia', 'media'] };
  if (/^\/(?:en|ua|ru|pl|de|es)\/?$/.test(path)) return { path, kind: 'home', tags: ['home'] };
  return { path, kind: 'other', tags: [] };
}

export type ContextualLeiaPrompt = {
  contextKind: LeiaRequestContext['page']['kind'];
  quickTopics: string[];
  guidanceMode: 'general' | 'healthcare-safe' | 'pregnancy-support' | 'summary' | 'community';
};

export function createContextualPrompt(page: LeiaRequestContext['page']): ContextualLeiaPrompt {
  const prompts: Record<LeiaRequestContext['page']['kind'], ContextualLeiaPrompt> = {
    home: { contextKind: 'home', quickTopics: ['explore', 'pregnancy', 'baby', 'family'], guidanceMode: 'general' },
    healthcare: { contextKind: 'healthcare', quickTopics: ['provider-directory', 'questions-for-a-doctor', 'disclaimer'], guidanceMode: 'healthcare-safe' },
    pregnancy: { contextKind: 'pregnancy', quickTopics: ['trimester', 'nutrition', 'sleep', 'appointments'], guidanceMode: 'pregnancy-support' },
    article: { contextKind: 'article', quickTopics: ['summarize', 'related-content', 'key-ideas'], guidanceMode: 'summary' },
    community: { contextKind: 'community', quickTopics: ['discussions', 'support', 'community-safety'], guidanceMode: 'community' },
    knowledge: { contextKind: 'knowledge', quickTopics: ['search', 'learning-path', 'popular-topics'], guidanceMode: 'general' },
    media: { contextKind: 'media', quickTopics: ['videos', 'podcasts', 'articles'], guidanceMode: 'general' },
    other: { contextKind: 'other', quickTopics: ['help', 'navigate', 'recommend'], guidanceMode: 'general' },
  };
  return prompts[page.kind];
}
