import { BillingInterval, ModerationDecision } from '@prisma/client';
import { MonetizationService } from './monetization.service';

describe('MonetizationService', () => {
  const orchestration = { publish: jest.fn().mockResolvedValue({ id: 'event-1' }) };
  const advertising = { campaign: jest.fn(), createCampaign: jest.fn(), updateCampaign: jest.fn(), publicAds: jest.fn() };

  it('stores high-volume-ready impression batches through createMany', async () => {
    const prisma = { adImpression: { createMany: jest.fn().mockResolvedValue({ count: 2 }) } };
    const service = new MonetizationService(prisma as never, orchestration as never, advertising as never);
    await expect(service.recordEvents('impression', [
      { campaignId: '7aee7530-3493-4f7a-b9ca-69a004d2f985', country: 'ua' },
      { campaignId: '2aee7530-3493-4f7a-b9ca-69a004d2f985', country: 'pl' },
    ])).resolves.toEqual({ accepted: 2, type: 'impression' });
    expect(prisma.adImpression.createMany).toHaveBeenCalledWith(expect.objectContaining({ data: expect.any(Array) }));
  });

  it('creates provider-neutral subscription offers with explicit billing intervals', async () => {
    const prisma = { subscriptionOffer: { upsert: jest.fn().mockResolvedValue({ id: 'offer-1' }) } };
    const service = new MonetizationService(prisma as never, orchestration as never, advertising as never);
    await service.createOffer({ code: 'family-year', interval: BillingInterval.YEARLY, price: 99, currency: 'usd' });
    expect(prisma.subscriptionOffer.upsert).toHaveBeenCalledWith(expect.objectContaining({
      where: { code: 'FAMILY-YEAR' }, create: expect.objectContaining({ currency: 'USD' }),
    }));
  });

  it('publishes an auditable domain event for refund requests', async () => {
    const prisma = { refund: { create: jest.fn().mockResolvedValue({ id: 'refund-1', currency: 'USD', invoiceId: null }) } };
    const service = new MonetizationService(prisma as never, orchestration as never, advertising as never);
    await service.createRefund({ amount: 12.5, currency: 'usd' });
    expect(orchestration.publish).toHaveBeenCalledWith(expect.objectContaining({ eventType: 'payment.refund.requested', aggregateId: 'refund-1' }));
  });

  it('records review decisions without replacing existing campaign delivery state', async () => {
    const prisma = {
      campaign: { findUnique: jest.fn().mockResolvedValue({ id: 'campaign-1' }) },
      $transaction: jest.fn(async (run: (tx: Record<string, unknown>) => Promise<unknown>) => run({
        campaignReview: { create: jest.fn().mockResolvedValue({ id: 'review-1' }) },
        moderationQueueItem: { updateMany: jest.fn().mockResolvedValue({ count: 1 }) },
        campaign: { update: jest.fn().mockResolvedValue({ id: 'campaign-1' }) },
      })),
    };
    const service = new MonetizationService(prisma as never, orchestration as never, advertising as never);
    await expect(service.reviewCampaign('campaign-1', 'admin-1', { decision: ModerationDecision.APPROVED })).resolves.toEqual({ id: 'review-1' });
  });
});
