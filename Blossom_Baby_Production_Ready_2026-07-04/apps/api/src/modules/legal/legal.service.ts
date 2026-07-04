import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class LegalService {
  constructor(private readonly prisma: PrismaService) {}
  async published(slug: string, locale: string) {
    const document = await this.prisma.legalDocumentRecord.findUnique({ where: { slug } });
    if (!document || document.status !== 'published') throw new NotFoundException('Legal document not found');
    const version = await this.prisma.legalDocumentVersion.findFirst({ where: { documentId: document.id, locale, publishedAt: { not: null } }, orderBy: { version: 'desc' } })
      ?? await this.prisma.legalDocumentVersion.findFirst({ where: { documentId: document.id, locale: 'en', publishedAt: { not: null } }, orderBy: { version: 'desc' } });
    if (!version) throw new NotFoundException('Legal document translation not found');
    return { document, version, fallback: version.locale !== locale };
  }
  async versions(slug: string, locale?: string) {
    const document = await this.prisma.legalDocumentRecord.findUnique({ where: { slug } });
    if (!document) throw new NotFoundException('Legal document not found');
    return this.prisma.legalDocumentVersion.findMany({ where: { documentId: document.id, locale }, orderBy: { version: 'desc' }, take: 100 });
  }
  async upsert(input: { slug: string; locale: string; title: string; description?: string; content: Record<string, unknown>; seo?: Record<string, unknown>; publish?: boolean }, actorId: string) {
    const document = await this.prisma.legalDocumentRecord.upsert({ where: { slug: input.slug }, update: { status: input.publish ? 'published' : undefined }, create: { slug: input.slug, status: input.publish ? 'published' : 'draft' } });
    const latest = await this.prisma.legalDocumentVersion.aggregate({ where: { documentId: document.id, locale: input.locale }, _max: { version: true } });
    const version = await this.prisma.legalDocumentVersion.create({ data: { documentId: document.id, locale: input.locale, version: (latest._max.version ?? 0) + 1, title: input.title, description: input.description, content: input.content as Prisma.InputJsonValue, seo: (input.seo ?? {}) as Prisma.InputJsonValue, publishedAt: input.publish ? new Date() : undefined, createdBy: actorId } });
    return { document, version };
  }
}
