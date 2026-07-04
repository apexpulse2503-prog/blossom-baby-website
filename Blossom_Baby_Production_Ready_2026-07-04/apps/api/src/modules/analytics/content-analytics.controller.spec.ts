import { AnalyticsEventType } from '@prisma/client';
import { ContentAnalyticsController } from './content-analytics.controller';
describe('ContentAnalyticsController', () => {
  it('normalizes country and persists first-party content events', async () => {
    const prisma = { contentMetric: { create: jest.fn().mockResolvedValue({ id: 'metric-1' }) } };
    const controller = new ContentAnalyticsController(prisma as never);
    await controller.track({ eventType: AnalyticsEventType.ARTICLE_VIEW, country: 'ua', language: 'uk', metadata: { source: 'website' } });
    expect(prisma.contentMetric.create).toHaveBeenCalledWith({ data: expect.objectContaining({ country: 'UA', language: 'uk' }) });
  });
});
