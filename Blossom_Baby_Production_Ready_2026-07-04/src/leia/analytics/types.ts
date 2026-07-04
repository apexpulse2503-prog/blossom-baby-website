export type LeiaAnalyticsEventName =
  | 'leia_question_asked'
  | 'leia_conversation_started'
  | 'leia_conversation_completed'
  | 'leia_recommendation_shown'
  | 'leia_recommendation_used'
  | 'leia_voice_started'
  | 'leia_voice_completed'
  | 'leia_response_rated'
  | 'leia_conversion_generated'
  | 'leia_safety_intervention';

export type LeiaAnalyticsEvent = {
  id: string;
  name: LeiaAnalyticsEventName;
  conversationId?: string;
  anonymousId?: string;
  userId?: string;
  locale: string;
  country?: string;
  topic?: string;
  durationSeconds?: number;
  properties: Record<string, unknown>;
  occurredAt: string;
};

export type LeiaInsightsDashboard = {
  range: { from: string; to: string };
  questions: { today: number; week: number; total: number };
  conversations: { total: number; averageDurationSeconds: number; completionRate: number };
  satisfaction: { average: number | null; responseCount: number };
  popularQuestions: Array<{ redactedQuestion: string; count: number }>;
  popularCountries: Array<{ country: string; count: number }>;
  popularLanguages: Array<{ locale: string; count: number }>;
  requestedTopics: Array<{ topic: string; count: number }>;
  recommendations: { shown: number; used: number; conversionRate: number };
  safety: { interventions: number; escalations: number };
};
