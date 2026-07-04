import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { QueueService } from '../../infrastructure/queue/queue.service';

type InboundWebhook = { eventId?: string; eventType?: string; signature?: string; payload: Record<string, unknown>; rawPayload?: Buffer };

@Injectable()
export class WebhookExecutionService {
  constructor(private readonly prisma: PrismaService, private readonly config: ConfigService, private readonly queues: QueueService) {}

  async receive(provider: string, input: InboundWebhook) {
    const normalizedProvider = provider.toLowerCase();
    const body = input.rawPayload?.toString('utf8') ?? JSON.stringify(input.payload);
    const providerEventId = input.eventId?.slice(0, 240) ?? createHash('sha256').update(`${normalizedProvider}:${body}`).digest('hex');
    const signature = this.validate(normalizedProvider, body, input.signature);
    if (!signature.valid) throw new UnauthorizedException('Webhook signature is invalid');

    const event = await this.prisma.webhookEvent.upsert({
      where: { provider_providerEventId: { provider: normalizedProvider, providerEventId } },
      update: {},
      create: { provider: normalizedProvider, providerEventId, eventType: input.eventType?.slice(0, 160) || 'unknown', payload: input.payload as Prisma.InputJsonValue },
    });
    await this.prisma.webhookSignatureValidation.create({ data: { webhookEventId: event.id, provider: normalizedProvider, valid: true, algorithm: signature.algorithm } });
    await this.prisma.webhookLog.create({ data: { webhookEventId: event.id, level: 'info', message: 'Inbound webhook accepted', context: { providerEventId, mockMode: signature.mockMode } } });
    await this.queues.add('webhooks', 'process-inbound', { webhookEventId: event.id, provider: normalizedProvider }, { jobId: `inbound-webhook:${event.id}` });
    return { accepted: true, duplicate: event.status !== 'received', eventId: event.id, mockMode: signature.mockMode };
  }

  async retry(eventId: string, error: unknown) {
    const retry = await this.prisma.webhookRetry.create({ data: { webhookEventId: eventId, attempt: 1, nextAttemptAt: new Date(Date.now() + 60_000), errorMessage: error instanceof Error ? error.message : 'Unknown webhook processing error' } });
    await this.queues.add('webhooks', 'retry-inbound', { webhookEventId: eventId, retryId: retry.id }, { jobId: `inbound-webhook-retry:${retry.id}`, delay: 60_000 });
    return retry;
  }

  private validate(provider: string, body: string, signature?: string) {
    const secret = this.secretFor(provider);
    if (!secret) return { valid: true, algorithm: 'mock-unconfigured', mockMode: true };
    if (!signature) return { valid: false, algorithm: 'hmac-sha256', mockMode: false };
    const expected = createHmac('sha256', secret).update(body).digest('hex');
    const supplied = signature.replace(/^sha256=/i, '');
    const valid = supplied.length === expected.length && timingSafeEqual(Buffer.from(supplied), Buffer.from(expected));
    return { valid, algorithm: 'hmac-sha256', mockMode: false };
  }

  private secretFor(provider: string) {
    const key = provider === 'stripe' ? 'webhooks.stripeSecret' : provider === 'paypal' ? 'webhooks.paypalSecret' : provider === 'email' ? 'webhooks.emailSecret' : 'webhooks.internalSecret';
    return this.config.get<string>(key, '');
  }
}
