import { SessionsService } from './sessions.service';

describe('SessionsService', () => {
  it('revokes all active sessions for a user', async () => {
    const prisma = {
      session: { updateMany: jest.fn().mockResolvedValue({ count: 4 }) },
    };
    const service = new SessionsService(prisma as never);
    await expect(service.revokeAll('user-1')).resolves.toEqual({ revokedSessions: 4 });
  });
});
