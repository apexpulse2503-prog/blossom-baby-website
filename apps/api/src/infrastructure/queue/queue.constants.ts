export const QUEUE_NAMES = [
  'email',
  'notifications',
  'analytics',
  'reports',
  'media',
  'ai',
  'automation',
  'integrations',
  'webhooks',
] as const;
export type QueueName = (typeof QUEUE_NAMES)[number];
