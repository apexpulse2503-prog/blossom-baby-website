import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { QueueService } from '../../infrastructure/queue/queue.service';
import type { CreateIntegrationDto } from '../orchestration/dto/orchestration.dto';
@Injectable()
export class IntegrationsService {
  constructor(private readonly prisma: PrismaService, private readonly queues: QueueService) {}
  providers() {
    return Object.fromEntries(['GOOGLE_CALENDAR','APPLE_CALENDAR','GOOGLE_DRIVE','APPLE_HEALTH','GOOGLE_FIT','STRIPE','PAYPAL','EMAIL','ANALYTICS','HEALTHCARE'].map((provider) => [provider, { prepared: true, connectedByDefault: false }]));
  }
  create(userId: string, dto: CreateIntegrationDto) {
    return this.prisma.integrationConnection.create({ data: {
      userId, familyId: dto.familyId, provider: dto.provider, externalAccountRef: dto.externalAccountRef,
      scopes: dto.scopes ?? [], configuration: (dto.configuration ?? {}) as Prisma.InputJsonValue,
    } });
  }
  list(userId: string) { return this.prisma.integrationConnection.findMany({ where: { userId }, orderBy: { createdAt: 'desc' } }); }
  async sync(id: string) {
    await this.queues.add('integrations', 'sync', { connectionId: id }, { jobId: `integration-sync:${id}:${Date.now()}` });
    return { queued: true, connectionId: id };
  }
}
