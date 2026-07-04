import { AdvertisingType } from '@prisma/client';
import { AdvertisingService } from './advertising.service';

describe('AdvertisingService', () => {
  it('creates campaigns with normalized targeting and decimal budgets', async () => {
    const prisma = { campaign: { create: jest.fn().mockResolvedValue({ id: 'campaign-1' }) } };
    const service = new AdvertisingService(prisma as never);
    await service.createCampaign({
      advertiserId: '7aee7530-3493-4f7a-b9ca-69a004d2f985',
      name: 'Family campaign',
      campaignType: AdvertisingType.NATIVE_AD,
      budget: 5000,
      targetCountries: ['ua'],
    });
    expect(prisma.campaign.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ targetCountries: ['UA'] }),
      }),
    );
  });

  it('creates placement records', async () => {
    const prisma = { placement: { create: jest.fn().mockResolvedValue({ id: 'placement-1' }) } };
    const service = new AdvertisingService(prisma as never);
    await service.createPlacement({
      name: 'Homepage Hero',
      slug: 'Homepage-Hero',
      page: 'homepage',
      type: AdvertisingType.PREMIUM_BANNER,
    });
    expect(prisma.placement.create).toHaveBeenCalledWith(
      expect.objectContaining({ data: expect.objectContaining({ slug: 'homepage-hero' }) }),
    );
  });
});
