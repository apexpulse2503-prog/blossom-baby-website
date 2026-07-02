import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class EcosystemDashboardService {
  constructor(private readonly prisma: PrismaService) {}

  async overview() {
    const [
      families,
      children,
      communities,
      posts,
      listings,
      subscriptions,
      appointments,
      telemedicineSessions,
      payments,
      referrals,
      documents,
      healthRecords,
      tasks,
      automations,
      integrations,
      rewards,
    ] = await Promise.all([
      this.prisma.family.count(),
      this.prisma.childProfile.count(),
      this.prisma.communitySpace.count(),
      this.prisma.communityPost.count(),
      this.prisma.marketplaceListing.groupBy({ by: ['status'], _count: true }),
      this.prisma.subscription.groupBy({ by: ['status'], _count: true }),
      this.prisma.appointment.groupBy({ by: ['status'], _count: true }),
      this.prisma.healthcareSession.count(),
      this.prisma.paymentTransaction.groupBy({ by: ['status'], _count: true, _sum: { amount: true } }),
      this.prisma.referral.groupBy({ by: ['status'], _count: true, _sum: { conversions: true } }),
      this.prisma.familyDocument.count(),
      this.prisma.healthRecord.count(),
      this.prisma.familyTask.groupBy({ by: ['status'], _count: true }),
      this.prisma.automationRule.groupBy({ by: ['status'], _count: true }),
      this.prisma.integrationConnection.groupBy({ by: ['provider', 'status'], _count: true }),
      this.prisma.rewardAccount.aggregate({ _count: true, _sum: { points: true } }),
    ]);
    return {
      families: { total: families, children },
      community: { spaces: communities, posts },
      marketplace: { listings },
      premium: { subscriptions },
      healthcare: { appointments, telemedicineSessions },
      payments,
      referrals,
      operations: { documents, healthRecords, tasks, automations, integrations, rewards },
    };
  }
}
