import { PlatformEventCategory } from '@prisma/client';
import { EventsService } from './events.service';

describe('EventsService', () => {
  it('ingests a batch and categorizes conversion events', async () => {
    const prisma = { platformEvent: { createMany: jest.fn().mockResolvedValue({ count: 1 }) } };
    const service = new EventsService(prisma as never);
    const result = await service.ingest([{
      id: '694872f5-4771-4ada-9c46-9726eb5f3890',
      name: 'form_submitted',
      occurredAt: new Date().toISOString(),
      anonymousId: 'visitor',
      sessionId: 'session',
      path: '/',
      language: 'en',
    }]);
    expect(result.accepted).toBe(1);
    expect(prisma.platformEvent.createMany).toHaveBeenCalledWith(
      expect.objectContaining({
        data: [expect.objectContaining({ category: PlatformEventCategory.CONVERSION })],
      }),
    );
  });
});
