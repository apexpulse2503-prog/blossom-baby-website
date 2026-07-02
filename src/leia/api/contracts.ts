import type { ConversationRequest, ConversationResponse, ConversationMessage } from '../conversation/types';
import type { LeiaMemory, LeiaMemoryKind } from '../memory/types';
import type { LeiaRecommendation } from '../recommendations/types';
import type { LeiaSearchQuery, LeiaSearchResult } from '../search/types';
import type { LeiaFamilyProfile } from '../family/types';
import type { LeiaInsightsDashboard } from '../analytics/types';

export interface LeiaApi {
  chat(request: ConversationRequest): Promise<ConversationResponse>;
  conversationHistory(conversationId: string): Promise<ConversationMessage[]>;
  recommendations(input: { familyProfileId?: string; locale: string; pagePath: string }): Promise<LeiaRecommendation[]>;
  search(query: LeiaSearchQuery): Promise<LeiaSearchResult[]>;
  memories(input: { kinds?: LeiaMemoryKind[] }): Promise<LeiaMemory[]>;
  remember(memory: LeiaMemory): Promise<void>;
  forget(memoryId?: string): Promise<void>;
  familyProfiles(): Promise<LeiaFamilyProfile[]>;
  voiceSession(input: { conversationId: string; locale: string }): Promise<{ token: string; expiresAt: string }>;
  insights(range: { from: string; to: string }): Promise<LeiaInsightsDashboard>;
}

export const leiaApiRoutes = [
  '/api/v1/leia/chat',
  '/api/v1/leia/conversations/:id',
  '/api/v1/leia/recommendations',
  '/api/v1/leia/search',
  '/api/v1/leia/memory',
  '/api/v1/leia/profiles',
  '/api/v1/leia/voice/sessions',
  '/api/v1/leia/analytics/insights',
] as const;
