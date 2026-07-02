import { Injectable } from '@nestjs/common';
import { ContentStatus, Prisma, RecommendationKind } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import type { RecommendationQueryDto } from './dto/leia.dto';

@Injectable()
export class RecommendationsService {
  constructor(private readonly prisma: PrismaService) {}

  async generate(query: RecommendationQueryDto, userId?: string) {
    const language = query.language ?? 'en';
    const profile = userId
      ? await this.prisma.personalizationProfile.findUnique({ where: { userId } })
      : null;
    const topics = profile?.preferredTopics ?? [];
    const [articles, videos, podcasts] = await Promise.all([
      this.prisma.article.findMany({ where: { status: ContentStatus.PUBLISHED, locale: language }, orderBy: [{ featured: 'desc' }, { publishedAt: 'desc' }], take: query.limit }),
      this.prisma.video.findMany({ where: { status: ContentStatus.PUBLISHED, locale: language }, orderBy: [{ featured: 'desc' }, { publishedAt: 'desc' }], take: query.limit }),
      this.prisma.podcastEpisode.findMany({ where: { status: ContentStatus.PUBLISHED, locale: language }, orderBy: [{ featured: 'desc' }, { publishedAt: 'desc' }], take: query.limit }),
    ]);
    const candidates = [
      ...articles.map((item) => ({ kind: RecommendationKind.ARTICLE, targetId: item.id, targetUrl: `/knowledge/${item.slug}`, title: item.title })),
      ...videos.map((item) => ({ kind: RecommendationKind.VIDEO, targetId: item.id, targetUrl: `/leia/videos/${item.slug}`, title: item.title })),
      ...podcasts.map((item) => ({ kind: RecommendationKind.PODCAST, targetId: item.id, targetUrl: `/leia/podcast/${item.slug}`, title: item.title })),
    ].slice(0, query.limit);
    return Promise.all(candidates.map((item, index) =>
      this.prisma.leiaRecommendation.create({
        data: {
          userId,
          anonymousId: query.anonymousId,
          ...item,
          reason: topics.length ? `Matches preferred topics: ${topics.join(', ')}` : `Relevant to ${query.pagePath ?? 'your current journey'}`,
          score: new Prisma.Decimal(Math.max(0.5, 1 - index * 0.05)),
          language,
          expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
        },
      }),
    ));
  }
}
