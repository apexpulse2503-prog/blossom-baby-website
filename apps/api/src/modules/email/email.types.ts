export type EmailMessage = {
  templateKey: string;
  to: string;
  recipientName?: string;
  locale: string;
  subject: string;
  payload: Record<string, unknown>;
};

export interface EmailProviderAdapter {
  readonly name: 'CONSOLE' | 'RESEND' | 'BREVO' | 'SENDGRID' | 'SMTP';
  send(message: EmailMessage): Promise<{ providerId: string }>;
}

export type EmailProviderConfiguration =
  | { provider: 'RESEND'; apiKey: string; from: string }
  | { provider: 'SENDGRID'; apiKey: string; from: string }
  | { provider: 'SMTP'; host: string; port: number; user: string; password: string; secure: boolean; from: string }
  | { provider: 'CONSOLE'; from: string };

export interface EmailProviderFactory {
  create(configuration: EmailProviderConfiguration): EmailProviderAdapter;
}

export type EmailDeliveryEvent = {
  provider: EmailProviderAdapter['name'];
  providerId: string;
  status: 'delivered' | 'deferred' | 'bounced' | 'complained';
  occurredAt: string;
  signature: string;
};
