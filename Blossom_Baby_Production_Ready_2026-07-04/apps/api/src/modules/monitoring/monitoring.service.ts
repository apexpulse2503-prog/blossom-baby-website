import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../database/prisma.service';
import { RedisService } from '../../infrastructure/redis/redis.service';
import { QueueService } from '../../infrastructure/queue/queue.service';
import { StorageService } from '../storage/storage.service';
import { DeploymentService } from '../deployment/deployment.service';
import { TelemetryService } from './telemetry.service';
import { EmailService } from '../email/email.service';

@Injectable()
export class MonitoringService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
    private readonly queues: QueueService,
    private readonly storage: StorageService,
    private readonly deployment: DeploymentService,
    private readonly telemetry: TelemetryService,
    private readonly config: ConfigService,
    private readonly email: EmailService,
  ) {}

  async health() {
    const [database, redis, queues, storage, email] = await Promise.all([
      this.prisma.$queryRaw`SELECT 1`.then(() => true).catch(() => false),
      this.redis.ping().catch(() => false),
      this.queues.health().catch(() => ({ enabled: true, status: 'down', queues: [] })),
      this.storage.health(),
      this.email.health().catch(() => ({ status: 'down', provider: 'unknown', queued: 0, failedLast24Hours: 0 })),
    ]);
    const redisRequired = this.config.get<boolean>('redis.required', false);
    const healthy = database && (redis || !redisRequired) && queues.status !== 'down';
    return {
      status: healthy ? 'ok' : 'degraded',
      checks: {
        application: 'up',
        database: database ? 'up' : 'down',
        redis: redis ? 'up' : redisRequired ? 'down' : 'optional-unavailable',
        queues,
        storage,
        email,
        analytics: {
          status: this.config.get<string>('analytics.ga4Id') || this.config.get<string>('analytics.gtmId') ? 'configured' : 'disabled',
          consentRequired: true,
        },
        environment: this.config.get<string>('app.environment'),
      },
      deployment: this.deployment.status(),
      telemetry: this.telemetry.configuration(),
      uptimeSeconds: Math.round(process.uptime()),
      checkedAt: new Date().toISOString(),
    };
  }
}
