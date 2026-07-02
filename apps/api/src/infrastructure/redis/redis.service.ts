import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Redis from 'ioredis';

@Injectable()
export class RedisService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(RedisService.name);
  private readonly client: Redis;
  private available = false;

  constructor(private readonly config: ConfigService) {
    this.client = new Redis(this.config.getOrThrow<string>('redis.url'), {
      lazyConnect: true,
      enableOfflineQueue: false,
      maxRetriesPerRequest: 1,
      retryStrategy: (attempt) => Math.min(attempt * 200, 2000),
    });
    this.client.on('error', (error) => {
      this.available = false;
      this.logger.warn(`Redis unavailable: ${error.message}`);
    });
    this.client.on('ready', () => {
      this.available = true;
    });
  }

  async onModuleInit() {
    try {
      await this.client.connect();
      await this.client.ping();
      this.available = true;
    } catch (error) {
      if (this.config.get<boolean>('redis.required')) {
        throw new ServiceUnavailableException('Redis is required but unavailable', {
          cause: error,
        });
      }
      this.logger.warn('Starting without Redis; distributed cache and session acceleration are degraded');
    }
  }

  async onModuleDestroy() {
    if (this.client.status !== 'end') await this.client.quit().catch(() => undefined);
  }

  async ping() {
    if (!this.available) return false;
    return (await this.client.ping()) === 'PONG';
  }

  async get<T>(key: string): Promise<T | null> {
    if (!this.available) return null;
    const value = await this.client.get(key);
    return value ? (JSON.parse(value) as T) : null;
  }

  async set<T>(key: string, value: T, ttlSeconds: number) {
    if (!this.available) return;
    await this.client.set(key, JSON.stringify(value), 'EX', ttlSeconds);
  }

  async delete(key: string) {
    if (!this.available) return;
    await this.client.del(key);
  }

  async increment(key: string, ttlSeconds: number) {
    if (!this.available) return 0;
    const count = await this.client.incr(key);
    if (count === 1) await this.client.expire(key, ttlSeconds);
    return count;
  }

  async ttl(key: string) {
    if (!this.available) return -2;
    return this.client.ttl(key);
  }

  async deleteByPrefix(prefix: string) {
    if (!this.available) return 0;
    let cursor = '0';
    let deleted = 0;
    do {
      const [next, keys] = await this.client.scan(cursor, 'MATCH', `${prefix}*`, 'COUNT', 200);
      cursor = next;
      if (keys.length) deleted += await this.client.del(...keys);
    } while (cursor !== '0');
    return deleted;
  }
}
