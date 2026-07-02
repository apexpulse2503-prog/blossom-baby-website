import { trackEvent } from '../../analytics/queue';
import type { LeiaAnalyticsEventName } from './types';

const globalEventMap: Partial<Record<LeiaAnalyticsEventName, Parameters<typeof trackEvent>[0]>> = {
  leia_question_asked: 'leia_question_asked',
  leia_conversation_started: 'leia_conversation_started',
  leia_recommendation_used: 'leia_recommendation_used',
  leia_voice_started: 'leia_voice_started',
  leia_safety_intervention: 'leia_safety_intervention',
};

export function trackLeiaEvent(
  name: LeiaAnalyticsEventName,
  properties: Record<string, unknown> = {},
) {
  const globalName = globalEventMap[name];
  if (globalName) trackEvent(globalName, properties);
}
