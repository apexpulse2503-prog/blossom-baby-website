import { RecommendationsService } from './recommendations.service';

describe('RecommendationsService', () => {
  it('generates explainable content recommendations', async () => {
    const prisma = {
      personalizationProfile: { findUnique: jest.fn().mockResolvedValue(null) },
      article: { findMany: jest.fn().mockResolvedValue([{ id: 'a', slug: 'guide', title: 'Guide' }]) },
      video: { findMany: jest.fn().mockResolvedValue([]) },
      podcastEpisode: { findMany: jest.fn().mockResolvedValue([]) },
      leiaRecommendation: { create: jest.fn(({ data }) => Promise.resolve({ id: 'r', ...data })) },
    };
    const result = await new RecommendationsService(prisma as never).generate({ language: 'en', pagePath: '/', limit: 3 });
    expect(result).toHaveLength(1);
    expect(result[0].reason).toContain('Relevant to');
  });
});
