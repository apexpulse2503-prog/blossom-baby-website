import type { AnalyticsEvent, AnalyticsTransport } from './types';
import { productionConfig } from '../config/production.config';

export class HttpAnalyticsTransport implements AnalyticsTransport {
  constructor(private readonly endpoint: string) {}

  async send(events: AnalyticsEvent[]) {
    const body = JSON.stringify({ events });
    if (navigator.sendBeacon) {
      const accepted = navigator.sendBeacon(
        `${this.endpoint}/events`,
        new Blob([body], { type: 'application/json' }),
      );
      if (accepted) return;
    }
    await fetch(`${this.endpoint}/events`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
      keepalive: true,
    });
  }
}

export const noopAnalyticsTransport: AnalyticsTransport = {
  async send() {},
};

export function createAnalyticsTransport() {
  const endpoint = productionConfig.api.analytics;
  return productionConfig.analytics.mode === 'production' && endpoint
    ? new HttpAnalyticsTransport(endpoint.replace(/\/$/, ''))
    : noopAnalyticsTransport;
}
