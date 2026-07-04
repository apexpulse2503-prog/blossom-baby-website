import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import type { UpdateUserDto } from './dto/update-user.dto';
import { AuditService } from '../audit/audit.service';

const userInclude = {
  profile: true,
  settings: true,
  preferences: true,
  security: true,
  roles: {
    include: {
      role: {
        include: {
          permissions: { include: { permission: true } },
        },
      },
    },
  },
} as const;

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService, private readonly audit: AuditService) {}

  async findAuthUserByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email: email.trim().toLowerCase() },
      include: userInclude,
    });
  }

  async findAuthUserByPhone(phone: string) {
    return this.prisma.user.findUnique({
      where: { phone: phone.trim() },
      include: userInclude,
    });
  }

  async findAuthUserById(id: string) {
    return this.prisma.user.findUnique({ where: { id }, include: userInclude });
  }

  async getPublicUser(id: string) {
    const user = await this.findAuthUserById(id);
    if (!user) throw new NotFoundException('User not found');
    return this.serialize(user);
  }

  async update(id: string, dto: UpdateUserDto) {
    const current = await this.findAuthUserById(id);
    if (!current) throw new NotFoundException('User not found');

    const user = await this.prisma.user.update({
      where: { id },
      data: {
        profile: {
          upsert: {
            create: {
              displayName: dto.displayName,
              firstName: dto.firstName,
              lastName: dto.lastName,
              avatarUrl: dto.avatarUrl,
              country: dto.country?.toUpperCase(),
              timezone: dto.timezone,
            },
            update: {
              displayName: dto.displayName,
              firstName: dto.firstName,
              lastName: dto.lastName,
              avatarUrl: dto.avatarUrl,
              country: dto.country?.toUpperCase(),
              timezone: dto.timezone,
            },
          },
        },
        settings: {
          upsert: {
            create: {
              language: dto.language ?? 'en',
              locale: dto.locale ?? dto.language ?? 'en',
              timezone: dto.timezone,
              marketingEmails: dto.marketingEmails ?? false,
              systemNotifications: dto.systemNotifications ?? true,
              pushNotifications: dto.pushNotifications ?? false,
              preferences: (dto.preferences ?? {}) as Prisma.InputJsonValue,
            },
            update: {
              language: dto.language,
              locale: dto.locale,
              timezone: dto.timezone,
              marketingEmails: dto.marketingEmails,
              systemNotifications: dto.systemNotifications,
              pushNotifications: dto.pushNotifications,
              preferences: dto.preferences as Prisma.InputJsonValue | undefined,
            },
          },
        },
      },
      include: userInclude,
    });
    await this.audit.record({
      actorId: id,
      event: 'identity.profile_updated',
      resource: 'user',
      resourceId: id,
    });
    return this.getPublicUser(user.id);
  }

  serialize(user: Awaited<ReturnType<UsersService['findAuthUserById']>>) {
    if (!user) throw new NotFoundException('User not found');
    return {
      id: user.id,
      email: user.email,
      phone: user.phone,
      status: user.status,
      emailVerified: Boolean(user.emailVerifiedAt),
      phoneVerified: Boolean(user.phoneVerifiedAt),
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
      lastLoginAt: user.lastLoginAt,
      profile: user.profile,
      settings: user.settings,
      preferences: user.preferences,
      roles: user.roles.map(({ role }) => role.key),
      permissions: [
        ...new Set(
          user.roles.flatMap(({ role }) =>
            role.permissions.map(({ permission }) => permission.key),
          ),
        ),
      ],
    };
  }
}
