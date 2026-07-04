import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { SessionStatus } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import type { JwtPayload } from './auth.types';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    config: ConfigService,
    private readonly prisma: PrismaService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: config.getOrThrow<string>('auth.accessSecret'),
      ignoreExpiration: false,
    });
  }

  async validate(payload: JwtPayload) {
    const session = await this.prisma.session.findUnique({
      where: { id: payload.sid },
      select: { status: true, expiresAt: true, userId: true, user: { select: { security: true } } },
    });
    if (
      !session ||
      session.userId !== payload.sub ||
      session.status !== SessionStatus.ACTIVE ||
      session.expiresAt <= new Date()
      || (session.user.security?.tokenVersion ?? 1) !== payload.tokenVersion
    ) {
      throw new UnauthorizedException('Session is no longer active');
    }
    return {
      id: payload.sub,
      sessionId: payload.sid,
      email: payload.email,
      roles: payload.roles,
      permissions: payload.permissions,
    };
  }
}
