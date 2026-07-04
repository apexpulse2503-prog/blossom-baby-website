import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { FamilyService } from '../family/family.service';
import type { CreateChildDto, CreateChildRecordDto } from '../ecosystem/dto/ecosystem.dto';

@Injectable()
export class ChildrenService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly families: FamilyService,
  ) {}

  async create(familyId: string, userId: string, dto: CreateChildDto) {
    await this.families.assertPermission(familyId, userId, ['OWNER', 'ADMIN', 'EDITOR']);
    return this.prisma.childProfile.create({
      data: {
        familyId,
        displayName: dto.displayName,
        birthDate: dto.birthDate ? new Date(dto.birthDate) : undefined,
        gender: dto.gender,
        avatarUrl: dto.avatarUrl,
        metadata: (dto.metadata ?? {}) as Prisma.InputJsonValue,
      },
    });
  }

  async details(childId: string, userId: string) {
    const child = await this.prisma.childProfile.findUnique({
      where: { id: childId },
      include: { records: { orderBy: { occurredAt: 'desc' }, take: 200 } },
    });
    if (!child) throw new NotFoundException('Child profile not found');
    await this.families.assertPermission(child.familyId, userId);
    return child;
  }

  async record(childId: string, userId: string, dto: CreateChildRecordDto) {
    const child = await this.prisma.childProfile.findUnique({ where: { id: childId } });
    if (!child) throw new NotFoundException('Child profile not found');
    await this.families.assertPermission(child.familyId, userId, ['OWNER', 'ADMIN', 'EDITOR']);
    return this.prisma.childRecord.create({
      data: {
        childId,
        createdBy: userId,
        type: dto.type,
        occurredAt: new Date(dto.occurredAt),
        title: dto.title,
        value: dto.value as Prisma.InputJsonValue,
        source: dto.source,
        assetId: dto.assetId,
        private: dto.private ?? true,
      },
    });
  }
}
