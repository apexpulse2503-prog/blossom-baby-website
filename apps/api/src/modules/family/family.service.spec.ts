import { FamilyService } from './family.service';

describe('FamilyService', () => {
  it('creates a family with the current user as owner', async () => {
    const prisma = {
      family: { create: jest.fn().mockResolvedValue({ id: 'family-1' }) },
    };
    const service = new FamilyService(prisma as never, { enqueue: jest.fn() } as never);
    await service.create('user-1', { name: 'Our Family', language: 'en' });
    expect(prisma.family.create).toHaveBeenCalledWith({
      data: expect.objectContaining({
        name: 'Our Family',
        members: {
          create: expect.objectContaining({ userId: 'user-1', permission: 'OWNER' }),
        },
      }),
      include: { members: true },
    });
  });
});
