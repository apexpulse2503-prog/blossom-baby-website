import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import nodemailer from 'nodemailer';
import type { EmailMessage, EmailProviderAdapter } from '../email.types';

const body = (message: EmailMessage) => {
  const reference = message.payload.submissionId ?? message.payload.leadId;
  return `Blossom Baby\n\n${message.subject}\n\nReference: ${typeof reference === 'string' || typeof reference === 'number' ? reference : ''}`;
};

@Injectable()
export class ResendEmailProvider implements EmailProviderAdapter {
  readonly name = 'RESEND' as const;
  constructor(private readonly config: ConfigService) {}
  async send(message: EmailMessage) {
    const key = this.config.get<string>('email.resendKey'); const from = this.config.get<string>('email.from');
    if (!key || !from) throw new Error('Resend is not configured');
    const response = await fetch('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ from, to: [message.to], subject: message.subject, text: body(message), tags: [{ name: 'template', value: message.templateKey.replace(/[^a-zA-Z0-9_-]/g, '_') }] }) });
    if (!response.ok) throw new Error(`Resend delivery failed (${response.status})`);
    const result = await response.json() as { id?: string }; if (!result.id) throw new Error('Resend response did not include an id'); return { providerId: result.id };
  }
}

@Injectable()
export class SendGridEmailProvider implements EmailProviderAdapter {
  readonly name = 'SENDGRID' as const;
  constructor(private readonly config: ConfigService) {}
  async send(message: EmailMessage) {
    const key = this.config.get<string>('email.sendgridKey'); const from = this.config.get<string>('email.from');
    if (!key || !from) throw new Error('SendGrid is not configured');
    const response = await fetch('https://api.sendgrid.com/v3/mail/send', { method: 'POST', headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ personalizations: [{ to: [{ email: message.to, name: message.recipientName }] }], from: { email: from }, subject: message.subject, content: [{ type: 'text/plain', value: body(message) }], custom_args: { templateKey: message.templateKey } }) });
    if (!response.ok) throw new Error(`SendGrid delivery failed (${response.status})`);
    return { providerId: response.headers.get('x-message-id') ?? `sendgrid_${crypto.randomUUID()}` };
  }
}

@Injectable()
export class SmtpEmailProvider implements EmailProviderAdapter {
  readonly name = 'SMTP' as const;
  constructor(private readonly config: ConfigService) {}
  async send(message: EmailMessage) {
    const smtp = this.config.get<{host:string;port:number;user:string;password:string}>('email.smtp'); const from = this.config.get<string>('email.from');
    if (!smtp?.host || !smtp.user || !smtp.password || !from) throw new Error('SMTP is not configured');
    const transport = nodemailer.createTransport({ host: smtp.host, port: smtp.port, secure: smtp.port === 465, auth: { user: smtp.user, pass: smtp.password } });
    const result = await transport.sendMail({ from, to: message.recipientName ? { address: message.to, name: message.recipientName } : message.to, subject: message.subject, text: body(message), headers: { 'X-Blossom-Template': message.templateKey } });
    return { providerId: result.messageId };
  }
}
