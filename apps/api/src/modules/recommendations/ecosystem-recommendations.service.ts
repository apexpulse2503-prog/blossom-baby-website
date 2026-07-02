import { Injectable } from '@nestjs/common';
import { ContentStatus, MarketplaceListingStatus, Prisma, RecommendationKind } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import type { EcosystemRecommendationQueryDto } from '../ecosystem/dto/ecosystem.dto';

@Injectable()
export class EcosystemRecommendationsService {
  constructor(private readonly prisma: PrismaService) {}

  async generate(userId: string, query: EcosystemRecommendationQueryDto) {
    const take = Math.min(query.pageSize, 30);
    const [articles, videos, listings, communities, premium] = await Promise.all([
      this.prisma.article.findMany({
        where: { status: ContentStatus.PUBLISHED, locale: query.language ?? 'en' },
        orderBy: [{ featured: 'desc' }, { publishedAt: 'desc' }],
        take,
      }),
      this.prisma.video.findMany({
        where: { status: ContentStatus.PUBLISHED, locale: query.language ?? 'en' },
        orderBy: [{ featured: 'desc' }, { publishedAt: 'desc' }],
        take,
      }),
      this.prisma.marketplaceListing.findMany({
        where: {
          status: MarketplaceListingStatus.ACTIVE,
          ...(query.country ? { countries: { has: query.country.toUpperCase() } } : {}),
        },
        orderBy: [{ sponsored: 'desc' }, { featured: 'desc' }],
        take,
      }),
      this.prisma.communitySpace.findMany({
        where: {
          status: 'ACTIVE',
          visibility: 'PUBLIC',
          ...(query.language ? { language: query.language } : {}),
        },
        orderBy: { createdAt: 'desc' },
        take,
      }),
      this.prisma.subscriptionPlan.findMany({ where: { active: true, tier: { not: 'FREE' } }, take: 3 }),
    ]);
    const context = [query.familyId && 'family', query.childId && 'child', query.pregnancyId && 'pregnancy']
      .filter(Boolean)
      .join(', ') || 'general journey';
    const candidates = [
      ...articles.map((item) => ({ kind: RecommendationKind.ARTICLE, id: item.id, url: `/knowledge/${item.slug}`, title: item.title })),
      ...videos.map((item) => ({ kind: RecommendationKind.VIDEO, id: item.id, url: `/leia/videos/${item.slug}`, title: item.title })),
      ...listings.map((item) => ({ kind: item.type === 'SERVICE' ? RecommendationKind.SERVICE : RecommendationKind.PRODUCT, id: item.id, url: `/marketplace/${item.slug}`, title: item.name })),
      ...communities.map((item) => ({ kind: RecommendationKind.COMMUNITY, id: item.id, url: `/community/${item.slug}`, title: item.name })),
      ...premium.map((item) => ({ kind: RecommendationKind.PREMIUM_FEATURE, id: item.id, url: '/premium', title: item.name })),
    ].slice(0, take);
    return Promise.all(candidates.map((item, index) => this.prisma.leiaRecommendation.create({
      data: {
        userId,
        kind: item.kind,
        targetId: item.id,
        targetUrl: item.url,
        title: item.title,
        reason: `Relevant to ${context}`,
        score: new Prisma.Decimal(Math.max(0.5, 1 - index * 0.03)),
        language: query.language ?? 'en',
        modelVersion: 'ecosystem-rules-v1',
        expiresAt: new Date(Date.now() + 12 * 60 * 60 * 1000),
      },
    })));
  }
}
