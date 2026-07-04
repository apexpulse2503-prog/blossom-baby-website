import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { RedisService } from '../redis/redis.service';

export const CACHE_NAMESPACES = [
  'api',
  'config',
  'language',
  'seo',
  'content',
  'analytics',
  'recommendation',
] as const;

@Injectable()
export class CacheService {
  constructor(
    private readonly redis: RedisService,
    private readonly config: ConfigService,
  ) {}

  async get<T>(namespace: string, key: string) {
    return this.redis.get<T>(this.key(namespace, key));
  }

  async set<T>(namespace: string, key: string, value: T, ttlSeconds?: number) {
    await this.redis.set(
      this.key(namespace, key),
      value,
      ttlSeconds ?? this.config.get<number>('cache.defaultTtl', 300),
    );
  }

  async remember<T>(namespace: string, key: string, factory: () => Promise<T>, ttl?: number) {
    const cached = await this.get<T>(namespace, key);
    if (cached !== null) return cached;
    const value = await factory();
    await this.set(namespace, key, value, ttl);
    return value;
  }

  async invalidate(namespace: string, key?: string) {
    return key
      ? this.redis.delete(this.key(namespace, key))
      : this.redis.deleteByPrefix(this.key(namespace, ''));
  }

  private key(namespace: string, key: string) {
    return `${this.config.get<string>('cache.prefix', 'blossom')}:${namespace}:${key}`;
  }
}
