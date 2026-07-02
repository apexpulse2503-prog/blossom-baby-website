import {
  CanActivate,
  ExecutionContext,
  HttpException,
  HttpStatus,
  Injectable,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import type { Request } from 'express';
import { RedisService } from '../../infrastructure/redis/redis.service';
import type { JwtPayload } from '../../modules/auth/auth.types';

@Injectable()
export class AdaptiveRateLimitGuard implements CanActivate {
  constructor(
    private readonly redis: RedisService,
    private readonly jwt: JwtService,
  ) {}

  async canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest<Request>();
    const payload = await this.payload(request);
    const policy = this.policy(payload?.roles ?? []);
    const tracker = payload?.sub ?? request.ip ?? 'unknown';
    const bucket = Math.floor(Date.now() / 60_000);
    const count = await this.redis.increment(`rate:${policy.name}:${tracker}:${bucket}`, 90);
    if (count > policy.limit) {
      throw new HttpException('Rate limit exceeded', HttpStatus.TOO_MANY_REQUESTS);
    }
    return true;
  }

  private async payload(request: Request) {
    const value = request.header('authorization');
    if (!value?.startsWith('Bearer ')) return null;
    try {
      return await this.jwt.verifyAsync<JwtPayload>(value.slice(7));
    } catch {
      return null;
    }
  }

  private policy(roles: string[]) {
    if (roles.some((role) => ['admin', 'super_admin', 'administrator', 'super-administrator'].includes(role))) {
      return { name: 'admin', limit: 1_200 };
    }
    if (roles.some((role) => ['advertiser', 'healthcare', 'investor', 'partner'].includes(role))) {
      return { name: 'business', limit: 600 };
    }
    if (roles.length) return { name: 'authenticated', limit: 300 };
    return { name: 'anonymous', limit: 120 };
  }
}
