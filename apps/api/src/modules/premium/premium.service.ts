import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class PremiumService {
  constructor(private readonly prisma: PrismaService) {}

  async access(userId: string) {
    const subscription = await this.prisma.subscription.findFirst({
      where: { userId, status: { in: ['TRIALING', 'ACTIVE'] }, currentPeriodEnd: { gt: new Date() } },
      include: { plan: true, entitlements: true },
      orderBy: { currentPeriodEnd: 'desc' },
    });
    return {
      premium: Boolean(subscription && subscription.plan.tier !== 'FREE'),
      tier: subscription?.plan.tier ?? 'FREE',
      entitlements: subscription?.entitlements ?? [],
      capabilities: {
        premiumContent: Boolean(subscription && subscription.plan.tier !== 'FREE'),
        premiumAnalytics: subscription?.plan.tier === 'FAMILY_PREMIUM',
        premiumRecommendations: Boolean(subscription && subscription.plan.tier !== 'FREE'),
        futureAiPremium: subscription?.entitlements.some((item) => item.key === 'ai.premium') ?? false,
      },
    };
  }
}
