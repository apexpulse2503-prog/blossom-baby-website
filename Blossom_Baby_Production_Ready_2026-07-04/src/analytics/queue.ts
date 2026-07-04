import { hasConsent, readConsent } from '../compliance/ConsentManager';
import { getVisitorContext } from '../crm/visitorContext';
import { createAnalyticsTransport } from './transport';
import type { AnalyticsEvent, AnalyticsEventName } from './types';
import { productionConfig } from '../config/production.config';

const queue: AnalyticsEvent[] = [];
const transport = createAnalyticsTransport();
let flushTimer: number | null = null;

export function analyticsAllowed() {
  if (productionConfig.analytics.mode === 'disabled') return false;
  if (productionConfig.analytics.mode === 'development') return true;
  const visitor = getVisitorContext();
  return hasConsent(readConsent(visitor.language), 'analytics');
}

export function trackEvent(
  name: AnalyticsEventName,
  properties: Record<string, unknown> = {},
) {
  if (!analyticsAllowed()) return;
  const visitor = getVisitorContext();
  queue.push({
    id: crypto.randomUUID(),
    name,
    occurredAt: new Date().toISOString(),
    anonymousId: visitor.anonymousId,
    sessionId: visitor.sessionId,
    path: location.pathname,
    language: visitor.language,
    country: visitor.country,
    trafficSource: visitor.referralSource,
    properties,
  });
  scheduleFlush();
}

function scheduleFlush() {
  if (flushTimer !== null) return;
  flushTimer = window.setTimeout(() => {
    flushTimer = null;
    void flushEvents();
  }, 1000);
}

export async function flushEvents() {
  if (queue.length === 0) return;
  const batch = queue.splice(0, 25);
  try {
    await transport.send(batch);
  } catch {
    queue.unshift(...batch);
  }
}
