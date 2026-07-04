import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../database/prisma.service';
import { RedisService } from '../../infrastructure/redis/redis.service';
import { QueueService } from '../../infrastructure/queue/queue.service';

@ApiTags('health')
@Controller('health')
export class HealthController {
  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
    private readonly config: ConfigService,
    private readonly queues: QueueService,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Application, database, Redis and environment health' })
  async health() {
    const checkedAt = new Date().toISOString();
    let database = false;
    try {
      await this.prisma.$queryRaw`SELECT 1`;
      database = true;
    } catch {
      database = false;
    }
    const redis = await this.redis.ping().catch(() => false);
    const redisRequired = this.config.get<boolean>('redis.required', false);
    return {
      status: database && (redis || !redisRequired) ? 'ok' : 'degraded',
      application: 'up',
      database: database ? 'up' : 'down',
      redis: redis ? 'up' : redisRequired ? 'down' : 'optional-unavailable',
      environment: this.config.get<string>('app.environment'),
      uptimeSeconds: Math.round(process.uptime()),
      checkedAt,
    };
  }

  @Get('live')
  live() {
    return { status: 'ok' };
  }

  @Get('ready')
  @ApiOperation({ summary: 'Readiness probe for database, Redis and queue dependencies' })
  async ready() {
    const database = await this.prisma.$queryRaw`SELECT 1`.then(() => true).catch(() => false);
    const redis = await this.redis.ping().catch(() => false);
    const queue = await this.queues.health().then(() => true).catch(() => false);
    const redisRequired = this.config.get<boolean>('redis.required', false);
    return {
      status: database && queue && (redis || !redisRequired) ? 'ok' : 'not-ready',
      database: database ? 'up' : 'down',
      redis: redis ? 'up' : redisRequired ? 'down' : 'optional-unavailable',
      queue: queue ? 'up' : 'down',
    };
  }
}
