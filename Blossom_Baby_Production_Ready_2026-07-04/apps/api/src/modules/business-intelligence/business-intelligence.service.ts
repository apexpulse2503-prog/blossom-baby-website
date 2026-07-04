import { Injectable } from '@nestjs/common';
import { LeadType, Prisma, ReportStatus } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import type { CreateReportDto, DashboardQueryDto } from './dto/dashboard-query.dto';

@Injectable()
export class BusinessIntelligenceService {
  constructor(private readonly prisma: PrismaService) {}

  async analytics(query: DashboardQueryDto) {
    const { from, to } = this.range(query);
    const eventWhere: Prisma.PlatformEventWhereInput = { createdAt: { gte: from, lte: to } };
    const [visitorsToday, visitorsWeek, visitorsMonth, sessions, users, countries, languages, pages, sources, conversions, content] =
      await Promise.all([
        this.uniqueVisitors(new Date(Date.now() - 86400000), new Date()),
        this.uniqueVisitors(new Date(Date.now() - 7 * 86400000), new Date()),
        this.uniqueVisitors(new Date(Date.now() - 30 * 86400000), new Date()),
        this.prisma.platformEvent.groupBy({ by: ['sessionId'], where: eventWhere }),
        this.prisma.platformEvent.groupBy({ by: ['anonymousId'], where: eventWhere }),
        this.prisma.platformEvent.groupBy({ by: ['country'], where: eventWhere, _count: true, orderBy: { _count: { country: 'desc' } }, take: 25 }),
        this.prisma.platformEvent.groupBy({ by: ['language'], where: eventWhere, _count: true, orderBy: { _count: { language: 'desc' } } }),
        this.prisma.platformEvent.groupBy({ by: ['page'], where: { ...eventWhere, eventType: 'page_view' }, _count: true, orderBy: { _count: { page: 'desc' } }, take: 20 }),
        this.prisma.platformEvent.groupBy({ by: ['utmSource'], where: eventWhere, _count: true, orderBy: { _count: { utmSource: 'desc' } }, take: 20 }),
        this.prisma.platformEvent.groupBy({ by: ['eventType'], where: { ...eventWhere, category: 'CONVERSION' }, _count: true, orderBy: { _count: { eventType: 'desc' } } }),
        this.prisma.contentMetric.groupBy({ by: ['eventType'], where: { occurredAt: { gte: from, lte: to } }, _count: true }),
      ]);
    return {
      range: { from, to },
      visitorsToday,
      visitorsThisWeek: visitorsWeek,
      visitorsThisMonth: visitorsMonth,
      sessions: sessions.length,
      users: users.length,
      returningUsers: await this.returningUsers(eventWhere),
      countries: countries.map((row) => ({ key: row.country ?? 'unknown', value: row._count })),
      languages: languages.map((row) => ({ key: row.language, value: row._count })),
      topPages: pages.map((row) => ({ key: row.page, value: row._count })),
      topTrafficSources: sources.map((row) => ({ key: row.utmSource ?? 'direct', value: row._count })),
      topConversions: conversions.map((row) => ({ key: row.eventType, value: row._count })),
      content: content.map((row) => ({ key: row.eventType, value: row._count })),
    };
  }

  async business(query: DashboardQueryDto) {
    const { from, to } = this.range(query);
    const createdAt = { gte: from, lte: to };
    const [registrations, leads, advertisers, healthcare, investors, newsletter, articles, videos, podcasts, campaigns, countries] = await Promise.all([
      this.prisma.user.count({ where: { createdAt } }),
      this.prisma.lead.count({ where: { createdAt } }),
      this.prisma.lead.count({ where: { createdAt, leadType: LeadType.ADVERTISER } }),
      this.prisma.lead.count({ where: { createdAt, leadType: LeadType.HEALTHCARE_PARTNER } }),
      this.prisma.lead.count({ where: { createdAt, leadType: LeadType.INVESTOR } }),
      this.prisma.newsletterSubscriber.count({ where: { createdAt } }),
      this.prisma.article.count({ where: { createdAt } }),
      this.prisma.video.count({ where: { createdAt } }),
      this.prisma.podcastEpisode.count({ where: { createdAt } }),
      this.prisma.campaign.findMany({ where: { createdAt }, include: { metrics: true } }),
      this.prisma.lead.groupBy({ by: ['country'], where: { createdAt }, _count: true, orderBy: { _count: { country: 'desc' } }, take: 25 }),
    ]);
    const ad = campaigns.flatMap((campaign) => campaign.metrics).reduce((sum, row) => ({
      impressions: sum.impressions + Number(row.impressions),
      clicks: sum.clicks + Number(row.clicks),
      spend: sum.spend + Number(row.spend),
    }), { impressions: 0, clicks: 0, spend: 0 });
    return {
      range: { from, to },
      registrations,
      leads,
      advertisers,
      healthcarePartners: healthcare,
      investors,
      newsletterGrowth: newsletter,
      contentGrowth: { articles, videos, podcasts },
      advertising: { ...ad, ctr: ad.impressions ? ad.clicks / ad.impressions : 0, revenuePreparation: true },
      countries: countries.map((row) => ({ country: row.country ?? 'unknown', leads: row._count })),
    };
  }

  async funnels(query: DashboardQueryDto) {
    const { from, to } = this.range(query);
    const definitions = [
      { slug: 'homepage-early-access', steps: ['page_view:/', 'cta_click:early-access', 'form_submitted:early-access'] },
      { slug: 'homepage-healthcare', steps: ['page_view:/', 'cta_click:healthcare', 'form_submitted:healthcare'] },
      { slug: 'homepage-advertiser', steps: ['page_view:/', 'cta_click:advertiser', 'form_submitted:advertiser'] },
      { slug: 'homepage-investor', steps: ['page_view:/', 'cta_click:investor', 'form_submitted:investor'] },
    ];
    return Promise.all(definitions.map(async (definition) => {
      const counts = await Promise.all(definition.steps.map(async (step) => {
        const [eventType, marker] = step.split(':');
        return this.prisma.platformEvent.count({
          where: {
            eventType,
            createdAt: { gte: from, lte: to },
            ...(eventType === 'page_view' ? { page: marker } : { metadata: { path: [], string_contains: marker } }),
          },
        });
      }));
      return {
        slug: definition.slug,
        steps: definition.steps.map((name, index) => ({ name, count: counts[index] })),
        conversionRate: counts[0] ? (counts.at(-1) ?? 0) / counts[0] : 0,
      };
    }));
  }

  createReport(dto: CreateReportDto, userId: string) {
    return this.prisma.generatedReport.create({
      data: {
        name: `${dto.period.toLowerCase()} business intelligence report`,
        period: dto.period,
        format: dto.format,
        status: ReportStatus.QUEUED,
        requestedBy: userId,
        filters: { from: dto.from, to: dto.to },
      },
    });
  }

  private range(query: DashboardQueryDto) {
    return {
      from: query.from ? new Date(query.from) : new Date(Date.now() - 30 * 86400000),
      to: query.to ? new Date(query.to) : new Date(),
    };
  }

  private async uniqueVisitors(from: Date, to: Date) {
    return (await this.prisma.platformEvent.groupBy({ by: ['anonymousId'], where: { createdAt: { gte: from, lte: to } } })).length;
  }

  private async returningUsers(where: Prisma.PlatformEventWhereInput) {
    const grouped = await this.prisma.platformEvent.groupBy({ by: ['anonymousId'], where, _count: true });
    return grouped.filter((row) => row._count > 1).length;
  }
}
