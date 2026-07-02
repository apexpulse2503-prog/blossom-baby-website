import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Prisma } from '@prisma/client';
import { CacheService } from '../../infrastructure/cache/cache.service';
import { AuditService } from '../audit/audit.service';
import { PrismaService } from '../../database/prisma.service';
import type { UpdateSettingDto } from './dto/update-setting.dto';

@Injectable()
export class SettingsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly cache: CacheService,
    private readonly config: ConfigService,
    private readonly audit: AuditService,
  ) {}

  publicSettings() {
    const env = this.config.get<string>('app.environment', 'development');
    return this.prisma.globalSetting.findMany({
      where: { isPublic: true, isSensitive: false, environment: { in: ['all', env] } },
      select: { key: true, category: true, value: true, version: true, updatedAt: true },
    });
  }

  list() {
    return this.prisma.globalSetting.findMany({ orderBy: [{ category: 'asc' }, { key: 'asc' }] });
  }

  regions() {
    return this.prisma.regionConfiguration.findMany({
      where: { active: true },
      orderBy: { name: 'asc' },
    });
  }

  async update(key: string, dto: UpdateSettingDto, actorId: string) {
    const setting = await this.prisma.globalSetting.upsert({
      where: { key },
      update: {
        value: dto.value as Prisma.InputJsonValue,
        category: dto.category,
        isPublic: dto.isPublic,
        isSensitive: dto.isSensitive,
        environment: dto.environment,
        updatedBy: actorId,
        version: { increment: 1 },
      },
      create: {
        key,
        value: dto.value as Prisma.InputJsonValue,
        category: dto.category,
        isPublic: dto.isPublic,
        isSensitive: dto.isSensitive,
        environment: dto.environment,
        updatedBy: actorId,
      },
    });
    await this.cache.invalidate('config');
    await this.audit.record({
      actorId,
      event: 'settings.updated',
      resource: 'global_setting',
      resourceId: key,
      metadata: { version: setting.version },
    });
    return setting;
  }
}
