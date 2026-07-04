export const launchPerformanceTargets = {
  campaignPeakRequestsPerSecond: 5000,
  registrationsPerMinute: 50_000,
  referralClicksPerMinute: 250_000,
  newsletterAudience: 10_000_000,
  mediaKitDownloadsPerMinute: 10_000,
  paymentWebhookEventsPerMinute: 50_000,
  mobileApiRequestsPerSecond: 10_000,
} as const;

export const launchScalingPolicy = {
  registrationEndpoint: 'stateless-idempotent-autoscaling',
  queuePosition: 'asynchronous-eventually-consistent',
  referralAttribution: 'edge-cookie-plus-server-event',
  campaignAnalytics: 'stream-ingestion-and-warehouse',
  newsletter: 'provider-batched-delivery',
  payments: 'provider-hosted-and-webhook-driven',
  mediaKits: 'signed-cdn-downloads',
} as const;
