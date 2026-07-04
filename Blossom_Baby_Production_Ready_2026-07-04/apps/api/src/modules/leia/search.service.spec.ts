import { SearchService } from './search.service';

describe('SearchService', () => {
  it('combines CMS and healthcare results', async () => {
    const prisma = {
      article: { findMany: jest.fn().mockResolvedValue([{ id: 'a', title: 'Baby sleep', slug: 'baby-sleep', excerpt: 'Guide' }]) },
      video: { findMany: jest.fn().mockResolvedValue([]) },
      podcastEpisode: { findMany: jest.fn().mockResolvedValue([]) },
      faqItem: { findMany: jest.fn().mockResolvedValue([]) },
      healthcarePartnerProfile: { findMany: jest.fn().mockResolvedValue([]) },
    };
    const result = await new SearchService(prisma as never).search({ q: 'sleep', language: 'en', limit: 10 });
    expect(result[0]).toMatchObject({ entity: 'article', title: 'Baby sleep' });
  });
});
