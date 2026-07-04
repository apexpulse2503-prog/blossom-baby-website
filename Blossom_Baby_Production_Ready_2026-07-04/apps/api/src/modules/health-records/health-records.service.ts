import { Injectable } from '@nestjs/common';
import { EncryptionService } from '../../common/security/encryption.service';
import { PrismaService } from '../../database/prisma.service';
import { FamilyService } from '../family/family.service';
import type { CreateHealthRecordDto } from '../orchestration/dto/orchestration.dto';

@Injectable()
export class HealthRecordsService {
  constructor(private readonly prisma: PrismaService, private readonly families: FamilyService, private readonly encryption: EncryptionService) {}
  async create(userId: string, dto: CreateHealthRecordDto) {
    await this.families.assertPermission(dto.familyId, userId, ['OWNER', 'ADMIN', 'EDITOR']);
    return this.prisma.healthRecord.create({ data: {
      familyId: dto.familyId, childId: dto.childId, pregnancyId: dto.pregnancyId,
      subjectUserId: dto.subjectUserId, type: dto.type, title: dto.title,
      occurredAt: new Date(dto.occurredAt), providerId: dto.providerId, documentId: dto.documentId,
      encryptedData: this.encryption.encrypt(JSON.stringify(dto.data)), createdBy: userId,
    } });
  }
  async list(familyId: string, userId: string) {
    await this.families.assertPermission(familyId, userId);
    const records = await this.prisma.healthRecord.findMany({ where: { familyId }, orderBy: { occurredAt: 'desc' }, take: 500 });
    return records.map((record) => ({ ...record, data: JSON.parse(this.encryption.decrypt(record.encryptedData)) as unknown, encryptedData: undefined }));
  }
}
