import type { ErrorReporter } from './errors';
import { productionConfig } from '../config/production.config';

export const clientErrorReporter: ErrorReporter = {
  capture(error, context) {
    const reference = crypto.randomUUID();
    const endpoint = productionConfig.api.errorReporting;
    if (endpoint) {
      const payload = JSON.stringify({
        reference,
        message: error instanceof Error ? error.message : 'Unknown client error',
        context,
        occurredAt: new Date().toISOString(),
      });
      if (!navigator.sendBeacon?.(endpoint, new Blob([payload], { type: 'application/json' }))) {
        void fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: payload,
          keepalive: true,
        }).catch(() => undefined);
      }
    }
    return reference;
  },
};
