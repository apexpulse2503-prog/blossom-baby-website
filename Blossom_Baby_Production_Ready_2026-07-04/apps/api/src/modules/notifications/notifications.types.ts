export type NotificationMessage = {
  userId?: string;
  templateKey: string;
  locale: string;
  channels: Array<'email' | 'system' | 'push' | 'sms' | 'telegram' | 'whatsapp'>;
  payload: Record<string, unknown>;
  idempotencyKey: string;
  familyId?: string;
  category?: string;
};

export interface NotificationProvider {
  enqueue(message: NotificationMessage): Promise<{ id: string }>;
}
