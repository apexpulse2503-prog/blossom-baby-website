import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import type { RewardPointsDto } from '../orchestration/dto/orchestration.dto';
@Injectable()
export class RewardsService {
  constructor(private readonly prisma: PrismaService) {}
  account(userId: string) {
    return this.prisma.rewardAccount.upsert({ where: { userId }, update: {}, create: { userId }, include: { entries: { orderBy: { createdAt: 'desc' }, take: 100 } } });
  }
  async add(dto: RewardPointsDto) {
    return this.prisma.$transaction(async (tx) => {
      const account = await tx.rewardAccount.upsert({ where: { userId: dto.userId }, update: { points: { increment: dto.points } }, create: { userId: dto.userId, points: dto.points } });
      const level = Math.max(1, Math.floor(Number(account.points) / 1000) + 1);
      await tx.rewardAccount.update({ where: { id: account.id }, data: { level } });
      return tx.rewardTransaction.create({ data: { accountId: account.id, type: dto.points >= 0 ? 'credit' : 'debit', points: dto.points, source: dto.source, sourceId: dto.sourceId, metadata: (dto.metadata ?? {}) as Prisma.InputJsonValue } });
    });
  }
}
