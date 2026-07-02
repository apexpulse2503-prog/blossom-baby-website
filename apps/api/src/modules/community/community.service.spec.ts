import { CommunityService } from './community.service';

describe('CommunityService', () => {
  it('filters discovery by country and language', async () => {
    const prisma = {
      communitySpace: { findMany: jest.fn().mockResolvedValue([]) },
    };
    const service = new CommunityService(prisma as never);
    await service.discover({ page: 1, pageSize: 20, country: 'ua', language: 'ua' });
    expect(prisma.communitySpace.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: expect.objectContaining({ country: 'UA', language: 'ua', status: 'ACTIVE' }),
      }),
    );
  });
});
