export const leiaPerformanceTargets = {
  clientBundleBlockingBytes: 0,
  firstFeedbackMilliseconds: 300,
  cachedRecommendationMilliseconds: 150,
  textResponseFirstTokenMilliseconds: 1500,
  voiceConnectionMilliseconds: 2000,
  availabilityPercent: 99.9,
  monthlyConversations: 50_000_000,
  concurrentConversations: 100_000,
} as const;

export const leiaCachePolicies = {
  publicContextSuggestionsSeconds: 300,
  publicKnowledgeRetrievalSeconds: 900,
  personalizedRecommendationsSeconds: 60,
  conversationResponses: 'no-shared-cache',
  memory: 'no-shared-cache',
  safetyDecisionsSeconds: 0,
} as const;

export const leiaLoadStrategy = {
  contextRuntime: 'zero-visual-no-network',
  conversation: 'load-on-user-action',
  voice: 'dynamic-import-after-permission',
  avatar: 'dynamic-import-after-feature-flag',
  recommendations: 'background-after-render',
  analytics: 'batched-background-delivery',
} as const;
