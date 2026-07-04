import { useRef } from 'react';
import { analyticsService } from './service';
import type { AnalyticsEventName } from './types';

const submitEvents: Record<string, AnalyticsEventName> = {
  'early-access': 'early_access_submit',
  'advertiser-media-kit': 'advertiser_submit',
  healthcare: 'healthcare_submit',
  investors: 'investor_submit',
  partners: 'partner_submit',
};

export function useFormTracking(formId: string) {
  const started = useRef(false);
  return {
    onFocusCapture: () => {
      if (started.current) return;
      started.current = true;
      analyticsService.track('form_started', { formId });
    },
    submitted: (leadType: string, eventName?: AnalyticsEventName) => {
      analyticsService.track('form_submitted', { formId, leadType });
      analyticsService.track(eventName ?? submitEvents[formId] ?? 'conversion', {
        formId,
        leadType,
      });
      analyticsService.track('conversion', { formId, conversionType: leadType });
    },
  };
}
