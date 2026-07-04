import { productionConfig } from '../config/production.config';
import { flushEvents, trackEvent } from './queue';
import type { AnalyticsEventName, AnalyticsService } from './types';

class ConfiguredAnalyticsService implements AnalyticsService {
  readonly mode = productionConfig.analytics.mode;

  track(
    name: AnalyticsEventName,
    properties: Record<string, unknown> = {},
  ) {
    trackEvent(name, properties);
  }

  flush() {
    return flushEvents();
  }
}

export const analyticsService: AnalyticsService = new ConfiguredAnalyticsService();
