import { AuditService } from './audit.service';

describe('AuditService', () => {
  it('records security-sensitive identity actions', async () => {
    const prisma = { auditLog: { create: jest.fn().mockResolvedValue({ id: 'audit-1' }) } };
    const service = new AuditService(prisma as never);
    await service.record({
      actorId: 'admin-1',
      event: 'identity.permission_changed',
      resource: 'permission',
      resourceId: 'permission-1',
    });
    expect(prisma.auditLog.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ event: 'identity.permission_changed' }),
      }),
    );
  });
});
