import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { FamilyService } from '../family/family.service';
import type { AddDocumentVersionDto, CreateDocumentDto } from '../orchestration/dto/orchestration.dto';

@Injectable()
export class DocumentsService {
  constructor(private readonly prisma: PrismaService, private readonly families: FamilyService) {}

  async create(userId: string, dto: CreateDocumentDto) {
    await this.families.assertPermission(dto.familyId, userId, ['OWNER', 'ADMIN', 'EDITOR']);
    return this.prisma.familyDocument.create({
      data: {
        familyId: dto.familyId, childId: dto.childId, pregnancyId: dto.pregnancyId,
        ownerUserId: userId, type: dto.type, title: dto.title, description: dto.description,
        language: dto.language ?? 'en', country: dto.country?.toUpperCase(),
        metadata: (dto.metadata ?? {}) as Prisma.InputJsonValue,
        versions: { create: { version: 1, assetId: dto.assetId, checksum: dto.checksum, mimeType: dto.mimeType, bytes: BigInt(dto.bytes), createdBy: userId } },
      },
      include: { versions: true },
    });
  }

  async list(familyId: string, userId: string) {
    await this.families.assertPermission(familyId, userId);
    return this.prisma.familyDocument.findMany({ where: { familyId }, include: { versions: { orderBy: { version: 'desc' }, take: 1 } }, orderBy: { updatedAt: 'desc' } });
  }

  async version(documentId: string, userId: string, dto: AddDocumentVersionDto) {
    const document = await this.prisma.familyDocument.findUnique({ where: { id: documentId } });
    if (!document) throw new NotFoundException('Document not found');
    await this.families.assertPermission(document.familyId, userId, ['OWNER', 'ADMIN', 'EDITOR']);
    return this.prisma.$transaction(async (tx) => {
      const next = document.currentVersion + 1;
      const version = await tx.documentVersion.create({ data: { documentId, version: next, assetId: dto.assetId, checksum: dto.checksum, mimeType: dto.mimeType, bytes: BigInt(dto.bytes), createdBy: userId } });
      await tx.familyDocument.update({ where: { id: documentId }, data: { currentVersion: next } });
      return version;
    });
  }
}
