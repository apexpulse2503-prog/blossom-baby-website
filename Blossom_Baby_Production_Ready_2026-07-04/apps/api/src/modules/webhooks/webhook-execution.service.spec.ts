import { WebhookExecutionService } from './webhook-execution.service';

describe('WebhookExecutionService', () => {
  it('accepts unconfigured providers only in explicitly recorded mock mode', async () => {
    const prisma = {
      webhookEvent: { upsert: jest.fn().mockResolvedValue({ id: 'event-1', status: 'received' }) },
      webhookSignatureValidation: { create: jest.fn().mockResolvedValue({}) },
      webhookLog: { create: jest.fn().mockResolvedValue({}) },
    };
    const config = { get: jest.fn().mockReturnValue('') };
    const queues = { add: jest.fn().mockResolvedValue({ id: 'job-1' }) };
    const service = new WebhookExecutionService(prisma as never, config as never, queues as never);

    await expect(service.receive('stripe', { eventId: 'evt-1', eventType: 'payment.succeeded', payload: { id: 'evt-1' } }))
      .resolves.toMatchObject({ accepted: true, eventId: 'event-1', mockMode: true });
    expect(queues.add).toHaveBeenCalledWith('webhooks', 'process-inbound', expect.any(Object), expect.any(Object));
  });
});
