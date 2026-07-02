import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import type { CreateAchievementDto } from '../ecosystem/dto/ecosystem.dto';

@Injectable()
export class AchievementsService {
  constructor(private readonly prisma: PrismaService) {}

  mine(userId: string) {
    return this.prisma.userAchievement.findMany({
      where: { userId },
      include: { achievement: true },
      orderBy: { updatedAt: 'desc' },
    });
  }

  create(dto: CreateAchievementDto) {
    return this.prisma.achievement.upsert({
      where: { key: dto.key },
      update: {
        name: dto.name,
        description: dto.description,
        category: dto.category,
        criteria: dto.criteria as Prisma.InputJsonValue | undefined,
      },
      create: {
        key: dto.key,
        name: dto.name,
        description: dto.description,
        category: dto.category ?? 'family',
        criteria: (dto.criteria ?? {}) as Prisma.InputJsonValue,
      },
    });
  }
}
