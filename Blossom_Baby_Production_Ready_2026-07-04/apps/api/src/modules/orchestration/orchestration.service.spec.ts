import { OrchestrationService } from './orchestration.service';

describe('OrchestrationService', () => {
  it('persists and queues domain events', async () => {
    const prisma = {
      domainEvent: {
        create: jest.fn().mockResolvedValue({ id: 'event-1', eventType: 'family.created' }),
        update: jest.fn().mockResolvedValue({}),
      },
      webhookSubscription: { findMany: jest.fn().mockResolvedValue([]) },
      webhookDelivery: { create: jest.fn() },
    };
    const queues = { add: jest.fn().mockResolvedValue({ id: 'job-1' }) };
    const service = new OrchestrationService(prisma as never, queues as never);
    await service.publish({
      eventType: 'family.created',
      aggregateType: 'family',
      aggregateId: 'family-1',
      payload: { familyId: 'family-1' },
    });
    expect(queues.add).toHaveBeenCalledWith(
      'integrations',
      'domain-event',
      expect.objectContaining({ eventId: 'event-1' }),
      expect.any(Object),
    );
  });
});
