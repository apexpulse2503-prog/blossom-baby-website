import { ConfigService } from '@nestjs/config';
import { FormType, LeadType } from '@prisma/client';
import { FormsService } from './forms.service';

describe('FormsService', () => {
  it('creates one submission, lead and activity transaction', async () => {
    const submission = { id: 'form-1', formType: FormType.EARLY_ACCESS };
    const lead = { id: 'lead-1', leadType: LeadType.EARLY_ACCESS_USER, email: 'parent@example.com' };
    const tx = {
      formSubmission: { create: jest.fn().mockResolvedValue(submission) },
      lead: { create: jest.fn().mockResolvedValue(lead) },
      leadActivity: { create: jest.fn().mockResolvedValue({}) },
      auditLog: { create: jest.fn().mockResolvedValue({}) },
    };
    const prisma = {
      $transaction: jest.fn((callback: (client: typeof tx) => unknown) => callback(tx)),
    };
    const email = { enqueue: jest.fn().mockResolvedValue({ id: 'email-1' }) };
    const service = new FormsService(
      prisma as never,
      { calculate: jest.fn().mockReturnValue(35) } as never,
      { createForLead: jest.fn().mockResolvedValue(null) } as never,
      { upsertSubscriber: jest.fn() } as never,
      email as never,
      { get: jest.fn((_key: string, fallback: unknown) => fallback) } as unknown as ConfigService,
    );

    const result = await service.submit(
      FormType.EARLY_ACCESS,
      { email: 'parent@example.com', language: 'en', fullName: 'Parent' },
      { ipAddress: 'hashed-ip', requestId: 'request-1' },
    );

    expect(result.lead.id).toBe('lead-1');
    expect(tx.formSubmission.create).toHaveBeenCalledTimes(1);
    expect(tx.lead.create).toHaveBeenCalledTimes(1);
    expect(email.enqueue).toHaveBeenCalledTimes(1);
  });
});
