import { Injectable } from '@nestjs/common';
import { createHash, randomBytes } from 'node:crypto';
import { DomainEventStatus, Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { QueueService } from '../../infrastructure/queue/queue.service';
import type { CreateWebhookDto, PublishDomainEventDto } from './dto/orchestration.dto';

@Injectable()
export class OrchestrationService {
  constructor(private readonly prisma: PrismaService, private readonly queues: QueueService) {}

  async publish(dto: PublishDomainEventDto) {
    const event = await this.prisma.domainEvent.create({ data: {
      eventType: dto.eventType, aggregateType: dto.aggregateType, aggregateId: dto.aggregateId,
      payload: dto.payload as Prisma.InputJsonValue, metadata: (dto.metadata ?? {}) as Prisma.InputJsonValue,
    } });
    await this.queues.add('integrations', 'domain-event', { eventId: event.id, eventType: event.eventType }, { jobId: `domain-event:${event.id}` });
    const subscriptions = await this.prisma.webhookSubscription.findMany({ where: { active: true, eventTypes: { has: event.eventType } } });
    await Promise.all(subscriptions.map(async (subscription) => {
      const delivery = await this.prisma.webhookDelivery.create({ data: { subscriptionId: subscription.id, eventId: event.id } });
      await this.queues.add('webhooks', 'deliver', { deliveryId: delivery.id, eventId: event.id }, { jobId: `webhook:${delivery.id}` });
    }));
    await this.prisma.domainEvent.update({ where: { id: event.id }, data: { status: DomainEventStatus.PUBLISHED, publishedAt: new Date() } });
    return event;
  }

  async createWebhook(ownerId: string, dto: CreateWebhookDto) {
    const secret = randomBytes(32).toString('base64url');
    const subscription = await this.prisma.webhookSubscription.create({ data: {
      ownerId, url: dto.url, eventTypes: dto.eventTypes,
      secretHash: createHash('sha256').update(secret).digest('hex'),
    } });
    return { subscription, secret };
  }

  events() { return this.prisma.domainEvent.findMany({ orderBy: { occurredAt: 'desc' }, take: 200 }); }

  status() {
    return Promise.all([
      this.prisma.domainEvent.groupBy({ by: ['status'], _count: true }),
      this.prisma.webhookDelivery.groupBy({ by: ['status'], _count: true }),
      this.prisma.integrationConnection.groupBy({ by: ['provider', 'status'], _count: true }),
      this.prisma.automationRun.groupBy({ by: ['status'], _count: true }),
    ]).then(([events, webhooks, integrations, automations]) => ({ events, webhooks, integrations, automations }));
  }
}
