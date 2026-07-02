import { Injectable } from '@nestjs/common';
import { ContentStatus } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import type { SearchQueryDto } from './dto/leia.dto';

@Injectable()
export class SearchService {
  constructor(private readonly prisma: PrismaService) {}

  async search(query: SearchQueryDto) {
    const contains = query.q.trim();
    const language = query.language ?? 'en';
    const [articles, videos, podcasts, faqs, healthcare] = await Promise.all([
      this.prisma.article.findMany({
        where: { status: ContentStatus.PUBLISHED, locale: language, OR: [{ title: { contains, mode: 'insensitive' } }, { content: { contains, mode: 'insensitive' } }] },
        take: query.limit,
      }),
      this.prisma.video.findMany({
        where: { status: ContentStatus.PUBLISHED, locale: language, OR: [{ title: { contains, mode: 'insensitive' } }, { description: { contains, mode: 'insensitive' } }] },
        take: query.limit,
      }),
      this.prisma.podcastEpisode.findMany({
        where: { status: ContentStatus.PUBLISHED, locale: language, OR: [{ title: { contains, mode: 'insensitive' } }, { description: { contains, mode: 'insensitive' } }] },
        take: query.limit,
      }),
      this.prisma.faqItem.findMany({
        where: { status: ContentStatus.PUBLISHED, locale: language, OR: [{ question: { contains, mode: 'insensitive' } }, { answer: { contains, mode: 'insensitive' } }] },
        take: query.limit,
      }),
      this.prisma.healthcarePartnerProfile.findMany({
        where: { verificationStatus: 'VERIFIED', OR: [{ name: { contains, mode: 'insensitive' } }, { specialization: { contains, mode: 'insensitive' } }] },
        take: query.limit,
      }),
    ]);
    return [
      ...articles.map((item) => ({ id: item.id, entity: 'article', title: item.title, summary: item.excerpt ?? '', url: `/knowledge/${item.slug}`, score: 1 })),
      ...videos.map((item) => ({ id: item.id, entity: 'video', title: item.title, summary: item.description ?? '', url: `/leia/videos/${item.slug}`, score: 0.9 })),
      ...podcasts.map((item) => ({ id: item.id, entity: 'podcast', title: item.title, summary: item.description ?? '', url: `/leia/podcast/${item.slug}`, score: 0.85 })),
      ...faqs.map((item) => ({ id: item.id, entity: 'faq', title: item.question, summary: item.answer, url: '/#faq', score: 0.8 })),
      ...healthcare.map((item) => ({ id: item.id, entity: 'healthcare', title: item.name, summary: item.specialization ?? '', url: '/healthcare', score: 0.75 })),
    ].slice(0, query.limit);
  }
}
