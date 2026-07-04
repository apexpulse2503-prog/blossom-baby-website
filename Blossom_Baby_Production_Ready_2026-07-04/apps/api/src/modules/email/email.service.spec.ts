import { ConfigService } from '@nestjs/config';
import { EmailService } from './email.service';

describe('EmailService', () => {
  it('queues provider-neutral email records', async () => {
    const prisma = {
      emailLog: { create: jest.fn().mockResolvedValue({ id: 'email-1' }) },
    };
    const service = new EmailService(
      prisma as never,
      { get: jest.fn((_key: string, fallback: unknown) => fallback) } as unknown as ConfigService,
      { send: jest.fn() } as never,
      { send: jest.fn() } as never,
      { send: jest.fn() } as never,
      { send: jest.fn() } as never,
    );
    await service.enqueue({
      templateKey: 'forms.contact.confirmation',
      to: 'USER@EXAMPLE.COM',
      locale: 'en',
      subject: 'Received',
      payload: { submissionId: 'form-1' },
    });
    expect(prisma.emailLog.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ recipientEmail: 'user@example.com' }),
      }),
    );
  });
});
