import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { ContentStatus, CmsPageStatus, Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { AuditService } from '../audit/audit.service';

@Injectable()
export class CmsHardeningService {
  constructor(private readonly prisma: PrismaService, private readonly audit: AuditService) {}
  async saveRevision(input: { entityType:string; entityId:string; locale?:string; payload:Record<string,unknown>; autosave?:boolean }, actorId:string) {
    const latest = await this.prisma.contentRevision.findFirst({ where: { entityType: input.entityType, entityId: input.entityId }, orderBy: { version: 'desc' } });
    const revision = await this.prisma.contentRevision.create({ data: { ...input, locale: input.locale ?? 'en', payload: input.payload as Prisma.InputJsonValue, version: (latest?.version ?? 0) + 1, createdBy: actorId } });
    await this.audit.record({ actorId, event: input.autosave ? 'cms.autosaved' : 'cms.revision_created', resource: input.entityType, resourceId: input.entityId, metadata: { revisionId: revision.id, version: revision.version } });
    return revision;
  }
  history(entityType:string, entityId:string) { return this.prisma.contentRevision.findMany({ where: { entityType, entityId }, orderBy: { version: 'desc' } }); }
  async revision(id:string) { const item = await this.prisma.contentRevision.findUnique({ where: { id } }); if (!item) throw new NotFoundException('Content revision not found'); return item; }
  async lock(entityType:string, entityId:string, ownerId:string) {
    const current = await this.prisma.contentLock.findUnique({ where: { entityType_entityId: { entityType, entityId } } });
    if (current && current.ownerId !== ownerId && current.expiresAt > new Date()) throw new ConflictException('Content is locked by another editor');
    return this.prisma.contentLock.upsert({ where: { entityType_entityId: { entityType, entityId } }, update: { ownerId, expiresAt: new Date(Date.now() + 10 * 60_000) }, create: { entityType, entityId, ownerId, expiresAt: new Date(Date.now() + 10 * 60_000) } });
  }
  async unlock(entityType:string, entityId:string, ownerId:string) { await this.prisma.contentLock.deleteMany({ where: { entityType, entityId, ownerId } }); return { released: true }; }
  async publishDue() {
    const now = new Date();
    const [articles, videos, podcasts, pages] = await this.prisma.$transaction([
      this.prisma.article.updateMany({ where: { status: ContentStatus.DRAFT, scheduledAt: { lte: now } }, data: { status: ContentStatus.PUBLISHED, publishedAt: now } }),
      this.prisma.video.updateMany({ where: { status: ContentStatus.DRAFT, scheduledAt: { lte: now } }, data: { status: ContentStatus.PUBLISHED, publishedAt: now } }),
      this.prisma.podcastEpisode.updateMany({ where: { status: ContentStatus.DRAFT, scheduledAt: { lte: now } }, data: { status: ContentStatus.PUBLISHED, publishedAt: now } }),
      this.prisma.cmsPage.updateMany({ where: { status: CmsPageStatus.DRAFT, scheduledAt: { lte: now } }, data: { status: CmsPageStatus.PUBLISHED, publishedAt: now } }),
    ]);
    return { articles: articles.count, videos: videos.count, podcasts: podcasts.count, pages: pages.count, processedAt: now.toISOString() };
  }
}
