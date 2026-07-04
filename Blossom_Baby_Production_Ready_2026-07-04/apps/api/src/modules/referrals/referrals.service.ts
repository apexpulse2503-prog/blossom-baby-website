import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { QueueService } from '../../infrastructure/queue/queue.service';
import { FamilyService } from '../family/family.service';
import type { CreateHealthcareReferralDto } from '../orchestration/dto/orchestration.dto';
@Injectable()
export class ReferralsService {
  constructor(private readonly prisma: PrismaService, private readonly families: FamilyService, private readonly queues: QueueService) {}
  async create(userId: string, dto: CreateHealthcareReferralDto) {
    await this.families.assertPermission(dto.familyId, userId);
    const referral = await this.prisma.healthcareReferral.create({ data: {
      directoryProfileId: dto.directoryProfileId, familyId: dto.familyId, childId: dto.childId,
      pregnancyId: dto.pregnancyId, requestedBy: userId, type: dto.type, reason: dto.reason,
      routingData: (dto.routingData ?? {}) as Prisma.InputJsonValue,
    } });
    await this.queues.add('notifications', 'healthcare-referral-created', { referralId: referral.id }, { jobId: `healthcare-referral:${referral.id}` });
    return referral;
  }
  mine(userId: string) {
    return this.prisma.healthcareReferral.findMany({ where: { requestedBy: userId }, orderBy: { createdAt: 'desc' } });
  }
}
