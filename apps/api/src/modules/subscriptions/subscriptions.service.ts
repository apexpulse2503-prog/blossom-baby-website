import { Injectable } from '@nestjs/common';
import { Prisma, SubscriptionStatus } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import type { CreatePlanDto, StartSubscriptionDto } from '../ecosystem/dto/ecosystem.dto';

@Injectable()
export class SubscriptionsService {
  constructor(private readonly prisma: PrismaService) {}

  plans() {
    return this.prisma.subscriptionPlan.findMany({ where: { active: true }, orderBy: { priceMonthly: 'asc' } });
  }

  mine(userId: string) {
    return this.prisma.subscription.findMany({
      where: { userId },
      include: { plan: true, entitlements: true, invoices: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  createPlan(dto: CreatePlanDto) {
    return this.prisma.subscriptionPlan.upsert({
      where: { tier: dto.tier },
      update: {
        name: dto.name,
        description: dto.description,
        priceMonthly: dto.priceMonthly === undefined ? undefined : new Prisma.Decimal(dto.priceMonthly),
        priceAnnual: dto.priceAnnual === undefined ? undefined : new Prisma.Decimal(dto.priceAnnual),
        currency: dto.currency?.toUpperCase(),
        features: dto.features as Prisma.InputJsonValue | undefined,
        regionalPrice: dto.regionalPricing as Prisma.InputJsonValue | undefined,
      },
      create: {
        tier: dto.tier,
        name: dto.name,
        description: dto.description,
        priceMonthly: dto.priceMonthly === undefined ? undefined : new Prisma.Decimal(dto.priceMonthly),
        priceAnnual: dto.priceAnnual === undefined ? undefined : new Prisma.Decimal(dto.priceAnnual),
        currency: dto.currency?.toUpperCase() ?? 'USD',
        features: (dto.features ?? []) as Prisma.InputJsonValue,
        regionalPrice: (dto.regionalPricing ?? {}) as Prisma.InputJsonValue,
      },
    });
  }

  start(userId: string, dto: StartSubscriptionDto) {
    const now = new Date();
    return this.prisma.subscription.create({
      data: {
        userId,
        familyId: dto.familyId,
        planId: dto.planId,
        provider: dto.provider,
        status: SubscriptionStatus.TRIALING,
        currentPeriodStart: now,
        currentPeriodEnd: new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000),
      },
      include: { plan: true },
    });
  }

  adminDashboard() {
    return this.prisma.subscription.groupBy({
      by: ['status'],
      _count: true,
    });
  }
}
