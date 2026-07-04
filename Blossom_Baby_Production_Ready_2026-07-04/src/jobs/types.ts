export const jobTypes = [
  'email-send',
  'newsletter-delivery',
  'media-processing',
  'analytics-aggregation',
  'seo-generation',
  'report-generation',
  'search-indexing',
  'integration-sync',
  'backup',
  'future-ai-task',
  'leia-response',
  'leia-safety-review',
  'leia-knowledge-indexing',
  'leia-recommendation-generation',
  'leia-learning-aggregation',
  'leia-content-generation',
  'leia-voice-processing',
  'waitlist-recalculation',
  'beta-invitation',
  'referral-attribution',
  'referral-reward',
  'newsletter-campaign',
  'media-kit-generation',
  'payment-webhook',
  'invoice-generation',
  'revenue-aggregation',
  'country-dashboard-aggregation',
] as const;

export type JobType = (typeof jobTypes)[number];

export type BackgroundJob = {
  id: string;
  type: JobType;
  queue: 'realtime' | 'default' | 'bulk' | 'media' | 'analytics' | 'ai';
  payload: Record<string, unknown>;
  status: 'queued' | 'running' | 'succeeded' | 'failed' | 'dead-lettered' | 'cancelled';
  attempts: number;
  maxAttempts: number;
  scheduledAt: string;
  startedAt?: string;
  finishedAt?: string;
  idempotencyKey: string;
  traceId: string;
};

export interface JobQueue {
  enqueue(job: BackgroundJob): Promise<void>;
  cancel(id: string): Promise<void>;
  retry(id: string): Promise<void>;
}

export const queuePolicy = {
  exponentialBackoff: true,
  maximumAttempts: 8,
  deadLetterQueue: true,
  idempotencyRequired: true,
  gracefulShutdownSeconds: 30,
  maximumPayloadBytes: 262144,
} as const;
