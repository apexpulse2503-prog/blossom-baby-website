import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { AuditService } from '../audit/audit.service';
import type {
  AssignRoleDto,
  BlockDeviceDto,
  CreatePermissionDto,
  CreateRoleDto,
  TrustDeviceDto,
  UpdateConsentDto,
  UpdatePreferencesDto,
} from './dto/identity.dto';

@Injectable()
export class IdentityPlatformService {
  constructor(private readonly prisma: PrismaService, private readonly audit: AuditService) {}

  preferences(userId: string) {
    return this.prisma.userPreference.upsert({
      where: { userId },
      update: {},
      create: { userId },
    });
  }

  async updatePreferences(userId: string, dto: UpdatePreferencesDto) {
    const preferences = await this.prisma.userPreference.upsert({
      where: { userId },
      update: {
        theme: dto.theme,
        language: dto.language,
        notificationPreferences: dto.notificationPreferences as Prisma.InputJsonValue | undefined,
        emailPreferences: dto.emailPreferences as Prisma.InputJsonValue | undefined,
        marketingPreferences: dto.marketingPreferences as Prisma.InputJsonValue | undefined,
        privacyPreferences: dto.privacyPreferences as Prisma.InputJsonValue | undefined,
        version: { increment: 1 },
      },
      create: {
        userId,
        theme: dto.theme,
        language: dto.language,
        notificationPreferences: (dto.notificationPreferences ?? {}) as Prisma.InputJsonValue,
        emailPreferences: (dto.emailPreferences ?? {}) as Prisma.InputJsonValue,
        marketingPreferences: (dto.marketingPreferences ?? {}) as Prisma.InputJsonValue,
        privacyPreferences: (dto.privacyPreferences ?? {}) as Prisma.InputJsonValue,
      },
    });
    await this.audit.record({ actorId: userId, event: 'identity.preferences_updated', resource: 'user_preferences', resourceId: preferences.id });
    return preferences;
  }

  consent(userId: string, dto: UpdateConsentDto) {
    const now = new Date();
    return this.prisma.userConsent.upsert({
      where: { userId_purpose_version: { userId, purpose: dto.purpose, version: dto.version } },
      update: {
        status: dto.granted ? 'GRANTED' : 'WITHDRAWN',
        grantedAt: dto.granted ? now : undefined,
        withdrawnAt: dto.granted ? null : now,
        evidence: dto.evidence as Prisma.InputJsonValue | undefined,
      },
      create: {
        userId,
        purpose: dto.purpose,
        version: dto.version,
        status: dto.granted ? 'GRANTED' : 'DENIED',
        country: dto.country?.toUpperCase(),
        locale: dto.locale ?? 'en',
        evidence: (dto.evidence ?? {}) as Prisma.InputJsonValue,
        grantedAt: dto.granted ? now : undefined,
      },
    });
  }

  devices(userId: string) {
    return this.prisma.userDevice.findMany({ where: { userId }, orderBy: { lastSeenAt: 'desc' } });
  }

  trustDevice(userId: string, dto: TrustDeviceDto) {
    return this.prisma.trustedDevice.upsert({
      where: { userId_deviceId: { userId, deviceId: dto.deviceId } },
      update: { name: dto.name, lastUsedAt: new Date() },
      create: { userId, deviceId: dto.deviceId, name: dto.name },
    });
  }

  blockDevice(actorId: string, dto: BlockDeviceDto) {
    return this.prisma.blockedDevice.create({
      data: { userId: dto.userId, deviceId: dto.deviceId, reason: dto.reason, blockedBy: actorId },
    });
  }

  securityOverview(userId: string) {
    return Promise.all([
      this.prisma.userSecurity.upsert({ where: { userId }, update: {}, create: { userId } }),
      this.prisma.loginHistory.findMany({ where: { userId }, orderBy: { createdAt: 'desc' }, take: 100 }),
      this.prisma.trustedDevice.findMany({ where: { userId }, orderBy: { lastUsedAt: 'desc' } }),
      this.prisma.blockedDevice.findMany({ where: { userId }, orderBy: { createdAt: 'desc' } }),
    ]).then(([security, loginHistory, trustedDevices, blockedDevices]) => ({
      security: { ...security, authenticatorSecret: security.authenticatorSecret ? 'configured' : null, backupCodesHash: security.backupCodesHash.length },
      loginHistory,
      trustedDevices,
      blockedDevices,
    }));
  }

  users() {
    return this.prisma.user.findMany({
      include: { profile: true, settings: true, preferences: true, roles: { include: { role: true } } },
      orderBy: { createdAt: 'desc' },
      take: 500,
    });
  }

  roles() {
    return this.prisma.role.findMany({ include: { permissions: { include: { permission: true } }, _count: { select: { users: true } } }, orderBy: { name: 'asc' } });
  }

  permissions() {
    return this.prisma.permissionGroup.findMany({ include: { permissions: true }, orderBy: { name: 'asc' } });
  }

  async createRole(actorId: string, dto: CreateRoleDto) {
    const permissions = dto.permissionKeys?.length
      ? await this.prisma.permission.findMany({ where: { OR: [{ key: { in: dto.permissionKeys } }, { externalKey: { in: dto.permissionKeys } }] } })
      : [];
    const role = await this.prisma.role.create({
      data: {
        key: dto.key,
        name: dto.name,
        description: dto.description,
        system: false,
        permissions: { create: permissions.map((permission) => ({ permissionId: permission.id, scope: 'own' })) },
      },
    });
    await this.audit.record({ actorId, event: 'identity.role_created', resource: 'role', resourceId: role.id });
    return role;
  }

  async assignRole(actorId: string, dto: AssignRoleDto) {
    const role = await this.prisma.role.findUniqueOrThrow({ where: { key: dto.roleKey } });
    const result = await this.prisma.userRole.upsert({
      where: { userId_roleId: { userId: dto.userId, roleId: role.id } },
      update: {},
      create: { userId: dto.userId, roleId: role.id },
    });
    await this.audit.record({ actorId, event: 'identity.role_assigned', resource: 'user', resourceId: dto.userId, metadata: { role: dto.roleKey } });
    return result;
  }

  async createPermission(actorId: string, dto: CreatePermissionDto) {
    const group = dto.groupKey
      ? await this.prisma.permissionGroup.upsert({
          where: { key: dto.groupKey },
          update: {},
          create: { key: dto.groupKey, name: dto.groupKey.replaceAll('-', ' ') },
        })
      : null;
    const permission = await this.prisma.permission.create({
      data: {
        key: dto.key,
        externalKey: dto.externalKey,
        resource: dto.resource,
        action: dto.action,
        groupId: group?.id,
      },
    });
    await this.audit.record({ actorId, event: 'identity.permission_created', resource: 'permission', resourceId: permission.id });
    return permission;
  }
}
