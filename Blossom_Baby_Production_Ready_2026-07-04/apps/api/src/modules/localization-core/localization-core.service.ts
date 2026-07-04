import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { AuditService } from '../audit/audit.service';
import type { UpsertLocalizedContentDto, UpsertTranslationDto } from './dto/localization.dto';

@Injectable()
export class LocalizationCoreService {
  constructor(private readonly prisma: PrismaService, private readonly audit: AuditService) {}

  catalog() {
    return Promise.all([
      this.prisma.language.findMany({ where: { active: true }, orderBy: { name: 'asc' } }),
      this.prisma.country.findMany({ where: { active: true }, orderBy: { name: 'asc' } }),
      this.prisma.region.findMany({ where: { active: true }, orderBy: { name: 'asc' } }),
      this.prisma.currency.findMany({ where: { active: true }, orderBy: { code: 'asc' } }),
      this.prisma.timezone.findMany({ where: { active: true }, orderBy: { name: 'asc' } }),
      this.prisma.locale.findMany({ where: { active: true }, orderBy: { code: 'asc' } }),
      this.prisma.countryConfiguration.findMany({ orderBy: { countryCode: 'asc' } }),
    ]).then(([languages, countries, regions, currencies, timezones, locales, countryConfigurations]) => ({
      languages, countries, regions, currencies, timezones, locales, countryConfigurations,
    }));
  }

  translations(locale: string, namespace?: string) {
    return this.prisma.translation.findMany({
      where: { locale, status: 'published', ...(namespace ? { namespace: { key: namespace } } : {}) },
      include: { namespace: true },
      orderBy: { key: 'asc' },
    });
  }

  async upsertTranslation(actorId: string, dto: UpsertTranslationDto) {
    const namespace = await this.prisma.translationNamespace.upsert({
      where: { key: dto.namespace },
      update: {},
      create: { key: dto.namespace },
    });
    const translation = await this.prisma.translation.upsert({
      where: { namespaceId_key_locale: { namespaceId: namespace.id, key: dto.key, locale: dto.locale } },
      update: {
        value: dto.value as Prisma.InputJsonValue,
        status: dto.status,
        version: { increment: 1 },
        updatedBy: actorId,
      },
      create: {
        namespaceId: namespace.id,
        key: dto.key,
        locale: dto.locale,
        value: dto.value as Prisma.InputJsonValue,
        status: dto.status ?? 'draft',
        updatedBy: actorId,
      },
    });
    await this.audit.record({ actorId, event: 'localization.translation_updated', resource: 'translation', resourceId: translation.id });
    return translation;
  }

  async publishNamespace(actorId: string, namespaceKey: string, locale: string) {
    const namespace = await this.prisma.translationNamespace.findUniqueOrThrow({ where: { key: namespaceKey } });
    const translations = await this.prisma.translation.findMany({ where: { namespaceId: namespace.id, locale } });
    const current = await this.prisma.translationVersion.aggregate({ where: { namespaceId: namespace.id, locale }, _max: { version: true } });
    const version = (current._max.version ?? 0) + 1;
    await this.prisma.translation.updateMany({ where: { namespaceId: namespace.id, locale }, data: { status: 'published' } });
    return this.prisma.translationVersion.create({
      data: {
        namespaceId: namespace.id,
        locale,
        version,
        snapshot: Object.fromEntries(translations.map((item) => [item.key, item.value])),
        publishedBy: actorId,
      },
    });
  }

  upsertContent(actorId: string, dto: UpsertLocalizedContentDto) {
    return this.prisma.localizedContent.upsert({
      where: {
        contentType_contentId_field_locale: {
          contentType: dto.contentType,
          contentId: dto.contentId,
          field: dto.field,
          locale: dto.locale,
        },
      },
      update: { value: dto.value as Prisma.InputJsonValue, version: { increment: 1 }, updatedBy: actorId },
      create: { ...dto, value: dto.value as Prisma.InputJsonValue, updatedBy: actorId },
    });
  }
}
