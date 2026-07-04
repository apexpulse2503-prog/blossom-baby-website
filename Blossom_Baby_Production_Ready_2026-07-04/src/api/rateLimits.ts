export type RateLimitPolicy = {
  key: string;
  requests: number;
  windowSeconds: number;
  burst: number;
  dimensions: Array<'ip' | 'user' | 'tenant' | 'route' | 'device'>;
};

export const rateLimitPolicies: RateLimitPolicy[] = [
  { key: 'auth-strict', requests: 5, windowSeconds: 60, burst: 2, dimensions: ['ip', 'device'] },
  { key: 'public-forms', requests: 10, windowSeconds: 60, burst: 3, dimensions: ['ip', 'route'] },
  { key: 'analytics-ingest', requests: 120, windowSeconds: 60, burst: 50, dimensions: ['ip', 'device'] },
  { key: 'search-standard', requests: 60, windowSeconds: 60, burst: 20, dimensions: ['ip', 'user', 'tenant'] },
  { key: 'public-read', requests: 300, windowSeconds: 60, burst: 100, dimensions: ['ip', 'route'] },
  { key: 'user-standard', requests: 180, windowSeconds: 60, burst: 50, dimensions: ['user', 'tenant'] },
  { key: 'leia-conversation', requests: 20, windowSeconds: 60, burst: 5, dimensions: ['ip', 'user', 'device'] },
  { key: 'leia-read', requests: 120, windowSeconds: 60, burst: 30, dimensions: ['ip', 'user', 'tenant'] },
  { key: 'leia-voice', requests: 5, windowSeconds: 60, burst: 2, dimensions: ['user', 'device'] },
  { key: 'launch-confirmation', requests: 10, windowSeconds: 60, burst: 3, dimensions: ['ip', 'device'] },
  { key: 'launch-read', requests: 60, windowSeconds: 60, burst: 20, dimensions: ['ip', 'user'] },
  { key: 'referral-write', requests: 20, windowSeconds: 60, burst: 5, dimensions: ['ip', 'user', 'device'] },
  { key: 'media-kit-download', requests: 20, windowSeconds: 60, burst: 5, dimensions: ['ip', 'user'] },
  { key: 'payment-write', requests: 10, windowSeconds: 60, burst: 3, dimensions: ['user', 'device'] },
  { key: 'admin-read', requests: 300, windowSeconds: 60, burst: 100, dimensions: ['user', 'tenant'] },
];
