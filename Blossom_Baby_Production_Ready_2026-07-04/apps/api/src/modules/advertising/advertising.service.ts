import { Injectable, NotFoundException } from '@nestjs/common';
import { CampaignStatus, PlacementStatus, Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import type {
  AdsQueryDto,
  CreateCampaignDto,
  CreateCreativeDto,
  CreatePlacementDto,
  UpdateCampaignDto,
} from './dto/advertising.dto';

@Injectable()
export class AdvertisingService {
  constructor(private readonly prisma: PrismaService) {}

  advertisers() {
    return this.prisma.advertiser.findMany({
      include: { businessAccount: true, campaigns: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async advertiserDashboard(email: string) {
    const advertiser = await this.prisma.advertiser.findFirst({
      where: { businessAccount: { email: email.toLowerCase() } },
      include: {
        businessAccount: true,
        campaigns: {
          include: { creatives: true, metrics: true },
          orderBy: { createdAt: 'desc' },
        },
      },
    });
    if (!advertiser) throw new NotFoundException('Advertiser profile not found');
    const totals = advertiser.campaigns.flatMap((campaign) => campaign.metrics).reduce(
      (result, metric) => ({
        impressions: result.impressions + Number(metric.impressions),
        clicks: result.clicks + Number(metric.clicks),
        conversions: result.conversions + Number(metric.conversions),
        spend: result.spend + Number(metric.spend),
      }),
      { impressions: 0, clicks: 0, conversions: 0, spend: 0 },
    );
    return {
      profile: advertiser.businessAccount,
      campaigns: advertiser.campaigns,
      statistics: {
        ...totals,
        ctr: totals.impressions ? totals.clicks / totals.impressions : 0,
      },
      reports: { available: false, preparation: 'Backend Pass 4' },
      invoices: { available: false, preparation: 'Backend Pass 4' },
      support: { route: '/api/v1/forms/contact', topic: 'advertising' },
    };
  }

  campaigns() {
    return this.prisma.campaign.findMany({
      include: { advertiser: true, creatives: { include: { placements: true } }, metrics: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async campaign(id: string) {
    const campaign = await this.prisma.campaign.findUnique({
      where: { id },
      include: {
        advertiser: { include: { businessAccount: true } },
        creatives: { include: { placements: { include: { placement: true } } } },
        metrics: { orderBy: { date: 'desc' } },
      },
    });
    if (!campaign) throw new NotFoundException('Campaign not found');
    return campaign;
  }

  createCampaign(dto: CreateCampaignDto) {
    return this.prisma.campaign.create({
      data: {
        ...dto,
        budget: new Prisma.Decimal(dto.budget),
        currency: dto.currency?.toUpperCase() ?? 'USD',
        startDate: dto.startDate ? new Date(dto.startDate) : undefined,
        endDate: dto.endDate ? new Date(dto.endDate) : undefined,
        targetCountries: dto.targetCountries?.map((value) => value.toUpperCase()) ?? [],
        targetLanguages: dto.targetLanguages ?? [],
        targetPages: dto.targetPages ?? [],
        targetDevices: dto.targetDevices ?? [],
        targetCategories: dto.targetCategories ?? [],
        targetContentTypes: dto.targetContentTypes ?? [],
        targeting: (dto.targeting ?? {}) as Prisma.InputJsonValue,
        priority: dto.priority ?? 0,
      },
    });
  }

  updateCampaign(id: string, dto: UpdateCampaignDto) {
    return this.prisma.campaign.update({
      where: { id },
      data: {
        ...dto,
        budget: dto.budget === undefined ? undefined : new Prisma.Decimal(dto.budget),
        startDate: dto.startDate ? new Date(dto.startDate) : undefined,
        endDate: dto.endDate ? new Date(dto.endDate) : undefined,
        targeting: dto.targeting as Prisma.InputJsonValue | undefined,
      },
    });
  }

  placements() {
    return this.prisma.placement.findMany({ orderBy: [{ page: 'asc' }, { section: 'asc' }] });
  }

  createPlacement(dto: CreatePlacementDto) {
    return this.prisma.placement.create({
      data: {
        ...dto,
        slug: dto.slug.toLowerCase(),
        dimensions: (dto.dimensions ?? {}) as Prisma.InputJsonValue,
        deviceTypes: dto.deviceTypes ?? [],
      },
    });
  }

  createCreative(dto: CreateCreativeDto) {
    const { placementIds = [], metadata = {}, ...creative } = dto;
    return this.prisma.creative.create({
      data: {
        ...creative,
        metadata: metadata as Prisma.InputJsonValue,
        placements: {
          create: placementIds.map((placementId) => ({ placementId })),
        },
      },
      include: { placements: true },
    });
  }

  async publicAds(query: AdsQueryDto) {
    const now = new Date();
    const placements = await this.prisma.placement.findMany({
      where: {
        status: PlacementStatus.ACTIVE,
        page: query.page,
        section: query.section,
        ...(query.device ? { deviceTypes: { has: query.device } } : {}),
      },
      include: {
        creatives: {
          include: {
            creative: {
              include: { campaign: true },
            },
          },
        },
      },
    });
    return placements
      .flatMap((placement) =>
        placement.creatives.map(({ creative, weight }) => ({ placement, creative, weight })),
      )
      .filter(({ creative }) => {
        const campaign = creative.campaign;
        return (
          campaign.status === CampaignStatus.ACTIVE &&
          (!campaign.startDate || campaign.startDate <= now) &&
          (!campaign.endDate || campaign.endDate >= now) &&
          (!query.country || !campaign.targetCountries.length || campaign.targetCountries.includes(query.country.toUpperCase())) &&
          (!query.language || !campaign.targetLanguages.length || campaign.targetLanguages.includes(query.language))
        );
      })
      .sort((a, b) => b.creative.campaign.priority - a.creative.campaign.priority)
      .slice(0, query.limit)
      .map(({ placement, creative }) => ({
        placement: { slug: placement.slug, page: placement.page, section: placement.section },
        creative: {
          id: creative.id,
          type: creative.type,
          headline: creative.headline,
          body: creative.body,
          destinationUrl: creative.destinationUrl,
          assetId: creative.assetId,
          metadata: creative.metadata,
          disclosure: 'Sponsored',
        },
      }));
  }
}
