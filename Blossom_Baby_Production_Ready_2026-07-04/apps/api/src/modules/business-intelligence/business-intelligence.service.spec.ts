import { BusinessIntelligenceService } from './business-intelligence.service';

describe('BusinessIntelligenceService', () => {
  it('calculates configured funnel steps and conversion rate', async () => {
    const prisma = {
      platformEvent: {
        count: jest
          .fn()
          .mockResolvedValueOnce(100)
          .mockResolvedValueOnce(40)
          .mockResolvedValueOnce(20)
          .mockResolvedValue(0),
      },
    };
    const service = new BusinessIntelligenceService(prisma as never);
    const funnels = await service.funnels({});
    expect(funnels[0].conversionRate).toBe(0.2);
    expect(funnels[0].steps).toHaveLength(3);
  });
});
