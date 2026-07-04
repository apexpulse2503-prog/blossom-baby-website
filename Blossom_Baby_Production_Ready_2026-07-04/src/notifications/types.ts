export const notificationChannels = [
  'email',
  'push',
  'in-app',
  'sms',
  'telegram',
  'whatsapp',
  'mobile-push',
] as const;

export type NotificationChannel = (typeof notificationChannels)[number];

export type Notification = {
  id: string;
  userId?: string;
  tenantId?: string;
  templateKey: string;
  locale: string;
  channels: NotificationChannel[];
  payload: Record<string, unknown>;
  status: 'queued' | 'processing' | 'sent' | 'delivered' | 'failed' | 'cancelled';
  scheduledAt: string;
  idempotencyKey: string;
};

export interface NotificationProvider {
  channel: NotificationChannel;
  send(notification: Notification): Promise<{ providerId: string }>;
}

export interface NotificationCenter {
  enqueue(notification: Notification): Promise<void>;
  cancel(id: string): Promise<void>;
  listForUser(userId: string): Promise<Notification[]>;
}
