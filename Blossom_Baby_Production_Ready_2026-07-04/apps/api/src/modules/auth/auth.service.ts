import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { compare, hash } from 'bcryptjs';
import { SessionStatus, UserStatus } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { UsersService } from '../users/users.service';
import type { LoginDto } from './dto/login.dto';
import type { RegisterDto } from './dto/register.dto';
import type { ResetPasswordDto } from './dto/recovery.dto';
import type { PhoneLoginDto, PhoneRegisterDto } from './dto/phone-auth.dto';
import type { JwtPayload, SessionContext } from './auth.types';
import { hashToken, opaqueToken } from './auth.utils';
import { LoginProtectionService } from '../../common/security/login-protection.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly users: UsersService,
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
    private readonly loginProtection: LoginProtectionService,
  ) {}

  async register(dto: RegisterDto, context: SessionContext) {
    const email = dto.email.trim().toLowerCase();
    if (await this.users.findAuthUserByEmail(email)) {
      throw new ConflictException('An account with this email already exists');
    }

    const passwordHash = await hash(
      dto.password,
      this.config.get<number>('auth.bcryptRounds', 12),
    );
    const verificationToken = opaqueToken();
    const user = await this.prisma.$transaction(async (tx) => {
      const role = await tx.role.upsert({
        where: { key: 'user' },
        update: {},
        create: { key: 'user', name: 'User', description: 'Standard authenticated user' },
      });
      const created = await tx.user.create({
        data: {
          email,
          passwordHash,
          profile: {
            create: {
              displayName: dto.displayName,
              country: dto.country?.toUpperCase(),
              timezone: dto.timezone,
            },
          },
          settings: {
            create: {
              language: dto.language ?? 'en',
              locale: dto.language ?? 'en',
              timezone: dto.timezone,
            },
          },
          preferences: {
            create: { language: dto.language ?? 'en' },
          },
          security: { create: {} },
          identities: {
            create: { provider: 'EMAIL', providerSubject: email },
          },
          roles: { create: { roleId: role.id } },
          verificationTokens: {
            create: {
              tokenHash: hashToken(verificationToken),
              expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
            },
          },
        },
      });
      await tx.auditLog.create({
        data: {
          actorId: created.id,
          event: 'identity.user_registered',
          resource: 'user',
          resourceId: created.id,
          ipHash: context.ipHash,
        },
      });
      return created;
    });

    const session = await this.issueSession(user.id, context);
    return {
      user: await this.users.getPublicUser(user.id),
      ...session,
      emailVerification: {
        required: true,
        ...(this.config.get<string>('app.environment') !== 'production'
          ? { developmentToken: verificationToken }
          : {}),
      },
    };
  }

  async login(dto: LoginDto, context: SessionContext) {
    context.rememberMe = dto.rememberMe;
    await this.loginProtection.assertAllowed(dto.email, context.ipHash);
    const user = await this.users.findAuthUserByEmail(dto.email);
    if (!user?.passwordHash || !(await compare(dto.password, user.passwordHash))) {
      await this.loginProtection.failure(dto.email, context.ipHash);
      await this.recordLogin(dto.email, undefined, context, false, 'invalid_credentials');
      throw new UnauthorizedException('Invalid email or password');
    }
    await this.loginProtection.success(dto.email, context.ipHash);
    if (
      user.status === UserStatus.SUSPENDED ||
      user.status === UserStatus.DISABLED ||
      user.status === UserStatus.DELETED
    ) {
      throw new UnauthorizedException('Account is not available');
    }
    await this.recordLogin(dto.email, user.id, context, true);

    await this.prisma.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    });
    await this.prisma.auditLog.create({
      data: {
        actorId: user.id,
        event: 'identity.login_succeeded',
        resource: 'session',
        ipHash: context.ipHash,
      },
    });
    return {
      user: this.users.serialize(user),
      ...(await this.issueSession(user.id, context)),
    };
  }

  async registerPhone(dto: PhoneRegisterDto, context: SessionContext) {
    if (await this.users.findAuthUserByPhone(dto.phone)) {
      throw new ConflictException('An account with this phone already exists');
    }
    const passwordHash = await hash(
      dto.password,
      this.config.get<number>('auth.bcryptRounds', 12),
    );
    const verificationToken = opaqueToken();
    const role = await this.prisma.role.upsert({
      where: { key: 'user' },
      update: {},
      create: { key: 'user', name: 'User' },
    });
    const user = await this.prisma.user.create({
      data: {
        phone: dto.phone,
        passwordHash,
        profile: {
          create: {
            firstName: dto.firstName,
            lastName: dto.lastName,
            displayName: [dto.firstName, dto.lastName].filter(Boolean).join(' ') || undefined,
            country: dto.country?.toUpperCase(),
          },
        },
        settings: {
          create: { language: dto.language ?? 'en', locale: dto.language ?? 'en' },
        },
        preferences: { create: { language: dto.language ?? 'en' } },
        security: { create: {} },
        identities: { create: { provider: 'PHONE', providerSubject: dto.phone } },
        roles: { create: { roleId: role.id } },
      },
    });
    await this.prisma.phoneVerificationToken.create({
      data: {
        userId: user.id,
        tokenHash: hashToken(verificationToken),
        expiresAt: new Date(Date.now() + 15 * 60 * 1000),
      },
    });
    const session = await this.issueSession(user.id, context);
    return {
      user: await this.users.getPublicUser(user.id),
      ...session,
      phoneVerification: {
        required: true,
        ...(this.config.get<string>('app.environment') !== 'production'
          ? { developmentToken: verificationToken }
          : {}),
      },
    };
  }

  async loginPhone(dto: PhoneLoginDto, context: SessionContext) {
    context.rememberMe = dto.rememberMe;
    await this.loginProtection.assertAllowed(dto.phone, context.ipHash);
    const user = await this.users.findAuthUserByPhone(dto.phone);
    if (!user?.passwordHash || !(await compare(dto.password, user.passwordHash))) {
      await this.loginProtection.failure(dto.phone, context.ipHash);
      await this.recordLogin(dto.phone, undefined, context, false, 'invalid_credentials');
      throw new UnauthorizedException('Invalid phone or password');
    }
    this.assertUserAvailable(user.status);
    await this.loginProtection.success(dto.phone, context.ipHash);
    await this.recordLogin(dto.phone, user.id, context, true);
    await this.prisma.user.update({ where: { id: user.id }, data: { lastLoginAt: new Date() } });
    return {
      user: this.users.serialize(user),
      ...(await this.issueSession(user.id, context)),
    };
  }

  async verifyPhone(token: string) {
    const record = await this.prisma.phoneVerificationToken.findUnique({
      where: { tokenHash: hashToken(token) },
    });
    if (!record || record.usedAt || record.expiresAt <= new Date()) {
      throw new UnauthorizedException('Phone verification token is invalid or expired');
    }
    await this.prisma.$transaction([
      this.prisma.phoneVerificationToken.update({
        where: { id: record.id },
        data: { usedAt: new Date() },
      }),
      this.prisma.user.update({
        where: { id: record.userId },
        data: { phoneVerifiedAt: new Date(), status: UserStatus.ACTIVE },
      }),
    ]);
    return { verified: true };
  }

  async refresh(value: string, context: SessionContext) {
    const [sessionId, secret] = value.split('.');
    if (!sessionId || !secret) throw new UnauthorizedException('Invalid refresh token');

    const session = await this.prisma.session.findUnique({ where: { id: sessionId } });
    if (
      !session ||
      session.status !== SessionStatus.ACTIVE ||
      session.expiresAt <= new Date() ||
      hashToken(secret) !== session.refreshTokenHash
    ) {
      if (session?.userId) await this.revokeAll(session.userId, 'refresh_token_reuse');
      throw new UnauthorizedException('Refresh token is invalid or expired');
    }

    const nextSecret = opaqueToken();
    const nextSession = await this.prisma.$transaction(async (tx) => {
      await tx.session.update({
        where: { id: session.id },
        data: { status: SessionStatus.REVOKED, revokedAt: new Date(), lastSeenAt: new Date() },
      });
      return tx.session.create({
        data: {
          userId: session.userId,
          refreshTokenHash: hashToken(nextSecret),
          deviceId: context.deviceId || session.deviceId,
          deviceName: context.deviceName ?? session.deviceName,
          userAgent: context.userAgent ?? session.userAgent,
          ipHash: context.ipHash,
          country: context.country ?? session.country,
          devicePlatform: context.platform ?? session.devicePlatform,
          browser: context.browser ?? session.browser,
          rotatedFromId: session.id,
          rememberMe: session.rememberMe,
          tokenVersion: session.tokenVersion + 1,
          expiresAt: this.refreshExpiry(session.rememberMe),
        },
      });
    });

    return this.tokensFor(nextSession.userId, nextSession.id, nextSecret);
  }

  async logout(sessionId: string, actorId: string) {
    await this.prisma.session.updateMany({
      where: { id: sessionId, userId: actorId, status: SessionStatus.ACTIVE },
      data: { status: SessionStatus.REVOKED, revokedAt: new Date() },
    });
    return { revoked: true };
  }

  async revokeAll(userId: string, reason = 'user_logout_all') {
    const result = await this.prisma.session.updateMany({
      where: { userId, status: SessionStatus.ACTIVE },
      data: { status: SessionStatus.REVOKED, revokedAt: new Date() },
    });
    await this.prisma.auditLog.create({
      data: { actorId: userId, event: `identity.${reason}`, resource: 'session' },
    });
    return { revokedSessions: result.count };
  }

  async verifyEmail(token: string) {
    const record = await this.prisma.verificationToken.findUnique({
      where: { tokenHash: hashToken(token) },
    });
    if (!record || record.usedAt || record.expiresAt <= new Date()) {
      throw new UnauthorizedException('Verification token is invalid or expired');
    }
    await this.prisma.$transaction([
      this.prisma.verificationToken.update({
        where: { id: record.id },
        data: { usedAt: new Date() },
      }),
      this.prisma.user.update({
        where: { id: record.userId },
        data: { emailVerifiedAt: new Date(), status: UserStatus.ACTIVE },
      }),
    ]);
    return { verified: true };
  }

  async requestRecovery(emailValue: string) {
    const user = await this.users.findAuthUserByEmail(emailValue);
    if (!user) return { accepted: true };
    const token = opaqueToken();
    await this.prisma.passwordResetToken.create({
      data: {
        userId: user.id,
        tokenHash: hashToken(token),
        expiresAt: new Date(Date.now() + 30 * 60 * 1000),
      },
    });
    return {
      accepted: true,
      ...(this.config.get<string>('app.environment') !== 'production'
        ? { developmentToken: token }
        : {}),
    };
  }

  async resetPassword(dto: ResetPasswordDto) {
    const record = await this.prisma.passwordResetToken.findUnique({
      where: { tokenHash: hashToken(dto.token) },
    });
    if (!record || record.usedAt || record.expiresAt <= new Date()) {
      throw new UnauthorizedException('Reset token is invalid or expired');
    }
    const passwordHash = await hash(
      dto.password,
      this.config.get<number>('auth.bcryptRounds', 12),
    );
    await this.prisma.$transaction([
      this.prisma.passwordResetToken.update({
        where: { id: record.id },
        data: { usedAt: new Date() },
      }),
      this.prisma.user.update({
        where: { id: record.userId },
        data: { passwordHash },
      }),
      this.prisma.userSecurity.upsert({
        where: { userId: record.userId },
        update: { passwordChangedAt: new Date(), tokenVersion: { increment: 1 } },
        create: { userId: record.userId, passwordChangedAt: new Date(), tokenVersion: 2 },
      }),
      this.prisma.session.updateMany({
        where: { userId: record.userId, status: SessionStatus.ACTIVE },
        data: { status: SessionStatus.REVOKED, revokedAt: new Date() },
      }),
    ]);
    return { reset: true };
  }

  async socialProviders() {
    const configured = await this.prisma.oAuthProvider.findMany({
      where: { enabled: true },
      select: { key: true, name: true, scopes: true },
      orderBy: { name: 'asc' },
    });
    return {
      google: this.config.get<boolean>('social.google', false),
      apple: this.config.get<boolean>('social.apple', false),
      facebook: this.config.get<boolean>('social.facebook', false),
      providers: configured,
      extensibility: 'CUSTOM identities use database-configured providerKey values',
    };
  }

  /**
   * Explicitly exposes provider readiness without pretending that credentials
   * exist. A provider adapter can replace this stage-safe boundary later.
   */
  oauthReadiness(provider: 'google' | 'apple' | 'facebook') {
    const enabled = this.config.get<boolean>(`social.${provider}`, false);
    const configured = provider === 'google'
      ? Boolean(this.config.get<string>('social.googleClientId') && this.config.get<string>('social.googleClientSecret'))
      : provider === 'apple'
        ? Boolean(this.config.get<string>('social.appleClientId') && this.config.get<string>('social.appleTeamId') && this.config.get<string>('social.appleKeyId') && this.config.get<string>('social.applePrivateKey'))
        : false;
    return {
      provider,
      enabled,
      configured,
      mode: enabled && configured ? 'adapter-required' : 'safe-mock',
      callbackHandling: 'state, PKCE, account linking and session issuing are reserved for the provider adapter',
    };
  }

  private async issueSession(userId: string, context: SessionContext) {
    const blocked = await this.prisma.blockedDevice.findFirst({
      where: {
        userId,
        deviceId: context.deviceId,
        OR: [{ expiresAt: null }, { expiresAt: { gt: new Date() } }],
      },
    });
    if (blocked) throw new UnauthorizedException('Device is blocked');
    await this.prisma.userDevice.upsert({
      where: { userId_deviceId: { userId, deviceId: context.deviceId } },
      update: {
        name: context.deviceName,
        platform: context.platform ?? 'UNKNOWN',
        browser: context.browser,
        country: context.country,
        lastSeenAt: new Date(),
      },
      create: {
        userId,
        deviceId: context.deviceId,
        name: context.deviceName,
        platform: context.platform ?? 'UNKNOWN',
        browser: context.browser,
        country: context.country,
      },
    });
    const secret = opaqueToken();
    const session = await this.prisma.session.create({
      data: {
        userId,
        refreshTokenHash: hashToken(secret),
        deviceId: context.deviceId,
        deviceName: context.deviceName,
        userAgent: context.userAgent,
        devicePlatform: context.platform ?? 'UNKNOWN',
        browser: context.browser,
        ipHash: context.ipHash,
        country: context.country,
        rememberMe: context.rememberMe ?? false,
        expiresAt: this.refreshExpiry(context.rememberMe),
      },
    });
    return this.tokensFor(userId, session.id, secret);
  }

  private async tokensFor(userId: string, sessionId: string, refreshSecret: string) {
    const user = await this.users.findAuthUserById(userId);
    if (!user) throw new UnauthorizedException();
    const serialized = this.users.serialize(user);
    const payload: JwtPayload = {
      sub: user.id,
      sid: sessionId,
      email: user.email ?? '',
      tokenVersion: user.security?.tokenVersion ?? 1,
      roles: serialized.roles,
      permissions: serialized.permissions,
    };
    return {
      accessToken: await this.jwt.signAsync(payload),
      refreshToken: `${sessionId}.${refreshSecret}`,
      tokenType: 'Bearer',
      expiresIn: this.config.get<string>('auth.accessTtl', '15m'),
    };
  }

  private refreshExpiry(rememberMe = false) {
    return new Date(
      Date.now() +
        (rememberMe ? this.config.get<number>('auth.rememberDays', 90) : this.config.get<number>('auth.refreshDays', 30)) *
          24 *
          60 *
          60 *
          1000,
    );
  }

  private async recordLogin(
    identity: string,
    userId: string | undefined,
    context: SessionContext,
    success: boolean,
    failureReason?: string,
  ) {
    const previous = userId
      ? await this.prisma.loginHistory.findFirst({
          where: { userId, success: true },
          orderBy: { createdAt: 'desc' },
        })
      : null;
    const riskScore = previous?.country && context.country && previous.country !== context.country ? 50 : 0;
    await this.prisma.loginHistory.create({
      data: {
        userId,
        identityHash: hashToken(identity.trim().toLowerCase()),
        success,
        deviceId: context.deviceId,
        platform: context.platform ?? 'UNKNOWN',
        browser: context.browser,
        ipHash: context.ipHash,
        country: context.country,
        riskScore,
        failureReason,
      },
    });
    if (!success) {
      await this.prisma.failedLogin.create({
        data: {
          identityHash: hashToken(identity.trim().toLowerCase()),
          ipHash: context.ipHash,
          deviceId: context.deviceId,
          reason: failureReason ?? 'unknown',
        },
      });
    }
  }

  private assertUserAvailable(status: UserStatus) {
    if (
      status === UserStatus.SUSPENDED ||
      status === UserStatus.DISABLED ||
      status === UserStatus.DELETED
    ) {
      throw new UnauthorizedException('Account is not available');
    }
  }
}
