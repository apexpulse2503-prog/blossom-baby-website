import { NewsletterTopic } from '@prisma/client';
import { NewsletterService } from './newsletter.service';

describe('NewsletterService', () => {
  it('normalizes topics and upserts a subscriber', async () => {
    const tx = {
      newsletterSubscriber: {
        upsert: jest.fn().mockResolvedValue({ id: 'subscriber-1' }),
      },
    };
    const service = new NewsletterService();
    await service.upsertSubscriber(tx as never, 'lead-1', 'USER@EXAMPLE.COM', {
      language: 'en',
      topics: ['pregnancy', 'leia-weekly'],
    });
    expect(tx.newsletterSubscriber.upsert).toHaveBeenCalledWith(
      expect.objectContaining({
        create: expect.objectContaining({
          email: 'user@example.com',
          topics: [NewsletterTopic.PREGNANCY, NewsletterTopic.LEIA_WEEKLY],
        }),
      }),
    );
  });
});
