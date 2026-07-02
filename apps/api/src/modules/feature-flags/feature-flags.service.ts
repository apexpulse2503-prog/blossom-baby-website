import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../database/prisma.service';
import { RedisService } from '../../infrastructure/redis/redis.service';

@Injectable()
export class FeatureFlagsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
    private readonly config: ConfigService,
  ) {}

  async isEnabled(key: string, context?: { country?: string; locale?: string }) {
    const cacheKey = `feature-flag:${key}`;
    const cached = await this.redis.get<{
      enabled: boolean;
      environments: string[];
      countries: string[];
      locales: string[];
      rolloutPercent: number;
      startsAt: string | null;
      endsAt: string | null;
    }>(cacheKey);
    const flag =
      cached ??
      (await this.prisma.featureFlag.findUnique({ where: { key } }).then((value) =>
        value
          ? {
              ...value,
              startsAt: value.startsAt?.toISOString() ?? null,
              endsAt: value.endsAt?.toISOString() ?? null,
            }
          : null,
      ));
    if (!flag?.enabled) return false;
    if (!cached) await this.redis.set(cacheKey, flag, 60);

    const now = new Date();
    if (flag.startsAt && new Date(flag.startsAt) > now) return false;
    if (flag.endsAt && new Date(flag.endsAt) <= now) return false;
    if (
      flag.environments.length &&
      !flag.environments.includes(this.config.get<string>('app.environment', 'development'))
    ) {
      return false;
    }
    if (flag.countries.length && (!context?.country || !flag.countries.includes(context.country))) {
      return false;
    }
    if (flag.locales.length && (!context?.locale || !flag.locales.includes(context.locale))) {
      return false;
    }
    return flag.rolloutPercent > 0;
  }

  list() {
    return this.prisma.featureFlag.findMany({ orderBy: { key: 'asc' } });
  }

  async update(
    key: string,
    input: {
      enabled: boolean;
      environments?: string[];
      countries?: string[];
      locales?: string[];
      rolloutPercent?: number;
    },
  ) {
    const flag = await this.prisma.featureFlag.upsert({
      where: { key },
      update: input,
      create: { key, ...input },
    });
    await this.redis.delete(`feature-flag:${key}`);
    return flag;
  }
}
