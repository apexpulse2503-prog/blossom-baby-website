import { Injectable } from '@nestjs/common';
import { OperationalStatus } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { QueueService } from '../../infrastructure/queue/queue.service';
import { AuditService } from '../audit/audit.service';

@Injectable()
export class BackupsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly queue: QueueService,
    private readonly audit: AuditService,
  ) {}

  list() {
    return this.prisma.backupRecord.findMany({ orderBy: { createdAt: 'desc' }, take: 100 });
  }

  async request(type: 'database' | 'configuration' | 'media' | 'content' | 'leads' | 'translations' | 'settings', actorId: string) {
    const record = await this.prisma.backupRecord.create({
      data: {
        type,
        requestedBy: actorId,
        metadata: { restoreTestRequired: true },
      },
    });
    await this.queue.add('reports', 'backup', { backupId: record.id, type }, {
      jobId: `backup:${record.id}`,
    });
    await this.audit.record({
      actorId,
      event: 'backup.requested',
      resource: 'backup',
      resourceId: record.id,
      metadata: { type, status: OperationalStatus.QUEUED },
    });
    return record;
  }
}
