import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { RedisService } from '../../infrastructure/redis/redis.service';
import { SecurityEventsService } from './security-events.service';

@Injectable()
export class LoginProtectionService {
  constructor(
    private readonly redis: RedisService,
    private readonly config: ConfigService,
    private readonly events: SecurityEventsService,
  ) {}

  async assertAllowed(identity: string, ipHash?: string) {
    const key = this.key(identity, ipHash);
    const attempts = await this.redis.get<number>(`${key}:locked`);
    if (attempts) {
      throw new HttpException('Authentication temporarily locked', HttpStatus.TOO_MANY_REQUESTS);
    }
  }

  async failure(identity: string, ipHash?: string) {
    const window = this.config.get<number>('security.loginWindowSeconds', 900);
    const max = this.config.get<number>('security.loginMaxAttempts', 8);
    const key = this.key(identity, ipHash);
    const count = await this.redis.increment(`${key}:attempts`, window);
    await this.events.record({
      type: 'identity.login_failed',
      severity: count >= max ? 'HIGH' : 'LOW',
      ipHash,
      metadata: { identityHash: this.identityHint(identity), attempt: count },
    });
    if (count >= max) {
      await this.redis.set(
        `${key}:locked`,
        count,
        this.config.get<number>('security.loginLockSeconds', 1800),
      );
    }
  }

  async success(identity: string, ipHash?: string) {
    const key = this.key(identity, ipHash);
    await Promise.all([
      this.redis.delete(`${key}:attempts`),
      this.redis.delete(`${key}:locked`),
    ]);
  }

  private key(identity: string, ipHash?: string) {
    return `security:login:${this.identityHint(identity)}:${ipHash ?? 'unknown'}`;
  }

  private identityHint(identity: string) {
    return Buffer.from(identity.trim().toLowerCase()).toString('base64url').slice(0, 80);
  }
}
