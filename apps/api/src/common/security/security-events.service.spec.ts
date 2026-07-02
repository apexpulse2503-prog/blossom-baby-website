import { SecurityEventsService } from './security-events.service';

describe('SecurityEventsService', () => {
  it('persists suspicious login evidence', async () => {
    const prisma = { securityEvent: { create: jest.fn().mockResolvedValue({ id: 'event-1' }) } };
    const service = new SecurityEventsService(prisma as never);
    await service.record({ type: 'identity.suspicious_login', severity: 'HIGH', ipHash: 'hash' });
    expect(prisma.securityEvent.create).toHaveBeenCalledWith(
      expect.objectContaining({ data: expect.objectContaining({ severity: 'HIGH' }) }),
    );
  });
});
