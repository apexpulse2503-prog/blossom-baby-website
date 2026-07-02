import { Injectable, NotFoundException } from '@nestjs/common';
import { CampaignStatus, CommercialCampaignStatus, CommercialStatus, CommerceStatus, ModerationDecision, Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { AdvertisingService } from '../advertising/advertising.service';
import { OrchestrationService } from '../orchestration/orchestration.service';
import type {
  CreateAdvertiserCompanyDto, CreateAIRecommendationDto, CreateCampaignGroupDto,
  CreateInvoiceDto, CreateOfferDto, CreatePaymentSessionDto, CreatePricingPlanDto,
  CreatePromotionDto, CreateRefundDto, CreateAdSlotDto, ReviewCampaignDto, TrackAdEventDto, UpdateAdvertiserCompanyDto,
} from './dto/monetization.dto';

@Injectable()
export class MonetizationService {
  constructor(private readonly prisma: PrismaService, private readonly orchestration: OrchestrationService, private readonly advertising: AdvertisingService) {}

  advertiserCompanies() { return this.prisma.advertiserCompany.findMany({ orderBy: { createdAt: 'desc' } }); }
  createAdvertiserCompany(dto: CreateAdvertiserCompanyDto) {
    return this.prisma.advertiserCompany.upsert({
      where: { advertiserId: dto.advertiserId },
      update: { ...dto, country: dto.country?.toUpperCase(), billingAddress: (dto.billingAddress ?? {}) as Prisma.InputJsonValue },
      create: { ...dto, country: dto.country?.toUpperCase(), billingAddress: (dto.billingAddress ?? {}) as Prisma.InputJsonValue },
    });
  }
  async advertiserCompany(id: string) {
    const company = await this.prisma.advertiserCompany.findUnique({ where: { id } });
    if (!company) throw new NotFoundException('Advertiser company not found');
    return company;
  }
  updateAdvertiserCompany(id: string, dto: UpdateAdvertiserCompanyDto) {
    return this.prisma.advertiserCompany.update({ where: { id }, data: { ...dto, country: dto.country?.toUpperCase(), billingAddress: dto.billingAddress as Prisma.InputJsonValue | undefined } });
  }
  suspendAdvertiserCompany(id: string) {
    return this.prisma.advertiserCompany.update({ where: { id }, data: { status: CommercialStatus.SUSPENDED } });
  }
  campaignGroups(advertiserId?: string) { return this.prisma.campaignGroup.findMany({ where: advertiserId ? { advertiserId } : undefined, orderBy: { createdAt: 'desc' } }); }
  createCampaignGroup(dto: CreateCampaignGroupDto) { return this.prisma.campaignGroup.create({ data: dto }); }
  campaigns(advertiserId?: string) { return this.prisma.campaign.findMany({ where: advertiserId ? { advertiserId } : undefined, include: { creatives: true, metrics: true }, orderBy: { createdAt: 'desc' } }); }
  campaign(id: string) { return this.advertising.campaign(id); }
  createCampaign(dto: Parameters<AdvertisingService['createCampaign']>[0]) { return this.advertising.createCampaign(dto); }
  updateCampaign(id: string, dto: Parameters<AdvertisingService['updateCampaign']>[1]) { return this.advertising.updateCampaign(id, dto); }
  archiveCampaign(id: string) { return this.prisma.campaign.update({ where: { id }, data: { status: CampaignStatus.ARCHIVED } }); }
  adSlots() { return this.prisma.adSlot.findMany({ orderBy: { createdAt: 'desc' } }); }
  createAdSlot(dto: CreateAdSlotDto) { return this.prisma.adSlot.upsert({ where: { key: dto.key }, update: { ...dto, dimensions: (dto.dimensions ?? {}) as Prisma.InputJsonValue }, create: { ...dto, dimensions: (dto.dimensions ?? {}) as Prisma.InputJsonValue } }); }
  async serveSlot(id: string, context: { country?: string; language?: string; device?: string }) {
    const slot = await this.prisma.adSlot.findUnique({ where: { id } });
    if (!slot?.active || !slot.placementId) return [];
    const placement = await this.prisma.placement.findUnique({ where: { id: slot.placementId } });
    if (!placement) return [];
    return this.advertising.publicAds({ page: placement.page, section: placement.section ?? undefined, country: context.country, language: context.language, device: context.device, limit: 5 });
  }

  async recordEvents(type: 'impression' | 'click' | 'view' | 'conversion', events: TrackAdEventDto[]) {
    if (events.length > 500) throw new Error('A batch may contain at most 500 ad events');
    const data = events.map(({ occurredAt, value, currency, durationMs, country, ...event }) => ({
      ...event, country: country?.toUpperCase(), occurredAt: occurredAt ? new Date(occurredAt) : undefined,
      ...(type === 'conversion' ? { value: value === undefined ? undefined : new Prisma.Decimal(value), currency: currency?.toUpperCase() } : {}),
      ...(type === 'view' ? { durationMs } : {}),
    }));
    const created = type === 'impression'
      ? await this.prisma.adImpression.createMany({ data })
      : type === 'click'
        ? await this.prisma.adClick.createMany({ data })
        : type === 'view'
          ? await this.prisma.adView.createMany({ data })
          : await this.prisma.adConversion.createMany({ data });
    return { accepted: created.count, type };
  }

  analytics(campaignId?: string) {
    return this.prisma.campaignAnalytics.findMany({ where: campaignId ? { campaignId } : undefined, orderBy: { date: 'desc' }, take: 365 });
  }
  advertiserAnalytics(advertiserId: string) { return this.prisma.advertiserAnalytics.findMany({ where: { advertiserId }, orderBy: { date: 'desc' }, take: 365 }); }
  async adminDashboard() {
    const [advertisers, campaigns, pendingModeration, revenue, delivery] = await Promise.all([
      this.prisma.advertiserCompany.count(),
      this.prisma.campaign.groupBy({ by: ['status'], _count: true }),
      this.prisma.moderationQueueItem.count({ where: { status: 'pending' } }),
      this.prisma.revenueAnalytics.aggregate({ _sum: { revenue: true } }),
      this.prisma.placementAnalytics.aggregate({ _sum: { impressions: true, clicks: true } }),
    ]);
    const impressions = Number(delivery._sum.impressions ?? 0);
    const clicks = Number(delivery._sum.clicks ?? 0);
    return { totalAdvertisers: advertisers, campaigns, pendingModeration, revenue: revenue._sum.revenue ?? new Prisma.Decimal(0), impressions, clicks, ctr: impressions ? clicks / impressions : 0 };
  }
  async runCampaignLifecycle(now = new Date()) {
    const [activated, finished] = await Promise.all([
      this.prisma.campaign.updateMany({ where: { status: CampaignStatus.PENDING, startDate: { lte: now }, OR: [{ endDate: null }, { endDate: { gt: now } }] }, data: { status: CampaignStatus.ACTIVE } }),
      this.prisma.campaign.updateMany({ where: { status: { in: [CampaignStatus.ACTIVE, CampaignStatus.PAUSED] }, endDate: { lte: now } }, data: { status: CampaignStatus.COMPLETED } }),
    ]);
    return { activated: activated.count, finished: finished.count, evaluatedAt: now.toISOString() };
  }
  pricingPlans() { return this.prisma.pricingPlan.findMany({ where: { active: true }, orderBy: [{ interval: 'asc' }, { price: 'asc' }] }); }
  createPricingPlan(dto: CreatePricingPlanDto) {
    return this.prisma.pricingPlan.upsert({ where: { code: dto.code.toUpperCase() }, update: { ...dto, currency: dto.currency?.toUpperCase(), features: (dto.features ?? []) as Prisma.InputJsonValue }, create: { ...dto, code: dto.code.toUpperCase(), currency: dto.currency?.toUpperCase() ?? 'USD', features: (dto.features ?? []) as Prisma.InputJsonValue } });
  }

  async createInvoice(dto: CreateInvoiceDto) {
    const amount = dto.items.reduce((sum, item) => sum.plus(new Prisma.Decimal(item.unitPrice).mul(item.quantity ?? 1)), new Prisma.Decimal(0));
    const number = `BB-${new Date().getUTCFullYear()}-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
    return this.prisma.$transaction(async (tx) => {
      const invoice = await tx.invoice.create({ data: { userId: dto.userId, subscriptionId: dto.subscriptionId, number, status: CommerceStatus.PENDING, amount, currency: dto.currency.toUpperCase(), dueAt: dto.dueAt ? new Date(dto.dueAt) : undefined } });
      await tx.invoiceItem.createMany({ data: dto.items.map((item) => ({ invoiceId: invoice.id, description: item.description, quantity: item.quantity ?? 1, unitPrice: new Prisma.Decimal(item.unitPrice), amount: new Prisma.Decimal(item.unitPrice).mul(item.quantity ?? 1), metadata: (item.metadata ?? {}) as Prisma.InputJsonValue })) });
      await tx.billingTransaction.create({ data: { invoiceId: invoice.id, advertiserId: dto.advertiserId, type: 'invoice_created', amount, currency: dto.currency.toUpperCase() } });
      return { ...invoice, items: dto.items, advertiserId: dto.advertiserId };
    });
  }
  invoices(userId?: string) { return this.prisma.invoice.findMany({ where: userId ? { userId } : undefined, orderBy: { createdAt: 'desc' }, take: 200 }); }

  async createPaymentSession(dto: CreatePaymentSessionDto) {
    const session = await this.prisma.paymentSession.create({ data: { ...dto, provider: dto.provider.toLowerCase(), amount: new Prisma.Decimal(dto.amount), currency: dto.currency?.toUpperCase() ?? 'USD', metadata: (dto.metadata ?? {}) as Prisma.InputJsonValue, expiresAt: new Date(Date.now() + 30 * 60 * 1000) } });
    await this.prisma.paymentAttempt.create({ data: { paymentSessionId: session.id, provider: session.provider } });
    await this.prisma.paymentHistory.create({ data: { paymentSessionId: session.id, eventType: 'payment.session.created' } });
    return session;
  }
  async recordWebhook(provider: string, payload: Record<string, unknown>) {
    const sessionId = typeof payload.paymentSessionId === 'string' ? payload.paymentSessionId : undefined;
    const history = await this.prisma.paymentHistory.create({ data: { paymentSessionId: sessionId, eventType: `payment.webhook.${provider.toLowerCase()}`, payload: payload as Prisma.InputJsonValue } });
    await this.orchestration.publish({ eventType: 'payment.webhook.received', aggregateType: 'payment_history', aggregateId: history.id, payload: { provider, paymentSessionId: sessionId ?? null } });
    return { accepted: true, id: history.id };
  }
  async createRefund(dto: CreateRefundDto) {
    const refund = await this.prisma.refund.create({ data: { ...dto, amount: new Prisma.Decimal(dto.amount), currency: dto.currency?.toUpperCase() ?? 'USD' } });
    await this.orchestration.publish({ eventType: 'payment.refund.requested', aggregateType: 'refund', aggregateId: refund.id, payload: { invoiceId: refund.invoiceId, amount: dto.amount, currency: refund.currency } });
    return refund;
  }

  offers() { return this.prisma.subscriptionOffer.findMany({ where: { active: true }, orderBy: { createdAt: 'desc' } }); }
  createOffer(dto: CreateOfferDto) { return this.prisma.subscriptionOffer.upsert({ where: { code: dto.code.toUpperCase() }, update: { ...dto, currency: dto.currency?.toUpperCase() }, create: { ...dto, code: dto.code.toUpperCase(), currency: dto.currency?.toUpperCase() ?? 'USD' } }); }
  promotions() { return this.prisma.promoCode.findMany({ orderBy: { createdAt: 'desc' } }); }
  createPromotion(dto: CreatePromotionDto) { return this.prisma.promoCode.upsert({ where: { code: dto.code.toUpperCase() }, update: { ...dto, code: dto.code.toUpperCase(), currency: dto.currency?.toUpperCase(), startsAt: dto.startsAt ? new Date(dto.startsAt) : undefined, endsAt: dto.endsAt ? new Date(dto.endsAt) : undefined }, create: { ...dto, code: dto.code.toUpperCase(), currency: dto.currency?.toUpperCase(), startsAt: dto.startsAt ? new Date(dto.startsAt) : undefined, endsAt: dto.endsAt ? new Date(dto.endsAt) : undefined } }); }

  async reviewCampaign(campaignId: string, reviewerId: string, dto: ReviewCampaignDto) {
    const campaign = await this.prisma.campaign.findUnique({ where: { id: campaignId } });
    if (!campaign) throw new NotFoundException('Campaign not found');
    const status = dto.decision === ModerationDecision.APPROVED ? CommercialCampaignStatus.APPROVED : dto.decision === ModerationDecision.REJECTED ? CommercialCampaignStatus.REJECTED : CommercialCampaignStatus.PENDING_REVIEW;
    const review = await this.prisma.$transaction(async (tx) => {
      const item = await tx.campaignReview.create({ data: { campaignId, reviewerId, decision: dto.decision, notes: dto.notes } });
      await tx.moderationQueueItem.updateMany({ where: { subjectType: 'campaign', subjectId: campaignId, status: 'pending' }, data: { status: 'resolved', assignedTo: reviewerId } });
      // Existing CampaignStatus intentionally remains the source of delivery state.
      await tx.campaign.update({ where: { id: campaignId }, data: { status: status === CommercialCampaignStatus.APPROVED ? 'PENDING' : status === CommercialCampaignStatus.REJECTED ? 'REJECTED' : 'PENDING' } });
      return item;
    });
    await this.orchestration.publish({ eventType: 'campaign.reviewed', aggregateType: 'campaign', aggregateId: campaignId, payload: { decision: dto.decision } });
    return review;
  }
  moderationQueue() { return this.prisma.moderationQueueItem.findMany({ where: { status: 'pending' }, orderBy: [{ priority: 'desc' }, { createdAt: 'asc' }] }); }
  recommendations() { return this.prisma.aIAdvertisingRecommendation.findMany({ orderBy: { createdAt: 'desc' }, take: 200 }); }
  createRecommendation(dto: CreateAIRecommendationDto) { return this.prisma.aIAdvertisingRecommendation.create({ data: { ...dto, recommendation: dto.recommendation as Prisma.InputJsonValue, confidence: dto.confidence === undefined ? undefined : new Prisma.Decimal(dto.confidence) } }); }
}
