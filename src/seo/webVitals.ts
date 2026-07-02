export type WebVitalName = 'LCP' | 'CLS' | 'INP' | 'FID';

export type WebVitalMetric = {
  name: WebVitalName;
  value: number;
  path: string;
};

export type WebVitalReporter = (metric: WebVitalMetric) => void;

export function startWebVitalsMonitoring(report: WebVitalReporter) {
  if (typeof PerformanceObserver === 'undefined') return () => undefined;

  const observers: PerformanceObserver[] = [];
  const observe = (
    type: string,
    callback: PerformanceObserverCallback,
    buffered = true,
  ) => {
    try {
      const observer = new PerformanceObserver(callback);
      observer.observe({ type, buffered });
      observers.push(observer);
    } catch {
      // Unsupported performance-entry types are ignored by design.
    }
  };

  observe('largest-contentful-paint', (list) => {
    const entries = list.getEntries();
    const last = entries[entries.length - 1];
    if (last) report({ name: 'LCP', value: last.startTime, path: location.pathname });
  });

  let cls = 0;
  observe('layout-shift', (list) => {
    for (const entry of list.getEntries()) {
      const shift = entry as PerformanceEntry & {
        value: number;
        hadRecentInput: boolean;
      };
      if (!shift.hadRecentInput) cls += shift.value;
    }
    report({ name: 'CLS', value: cls, path: location.pathname });
  });

  observe('event', (list) => {
    const longest = Math.max(...list.getEntries().map((entry) => entry.duration), 0);
    if (longest) report({ name: 'INP', value: longest, path: location.pathname });
  });

  observe('first-input', (list) => {
    const first = list.getEntries()[0] as PerformanceEventTiming | undefined;
    if (first) {
      report({
        name: 'FID',
        value: first.processingStart - first.startTime,
        path: location.pathname,
      });
    }
  });

  return () => observers.forEach((observer) => observer.disconnect());
}
