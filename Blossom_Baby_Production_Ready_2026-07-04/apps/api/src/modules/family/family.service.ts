import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { FamilyPermissionLevel, Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { NotificationsService } from '../notifications/notifications.service';
import type {
  CreateFamilyDto,
  CreatePregnancyDto,
  InviteFamilyMemberDto,
  TimelineEventDto,
  CreateFamilyInvitationDto,
  ChangeFamilyMemberDto,
} from '../ecosystem/dto/ecosystem.dto';
import { hashToken, opaqueToken } from '../auth/auth.utils';

@Injectable()
export class FamilyService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly notifications: NotificationsService,
  ) {}

  create(userId: string, dto: CreateFamilyDto) {
    return this.prisma.family.create({
      data: {
        name: dto.name,
        country: dto.country?.toUpperCase(),
        language: dto.language ?? 'en',
        timezone: dto.timezone,
        settings: (dto.settings ?? {}) as Prisma.InputJsonValue,
        members: {
          create: {
            userId,
            role: 'MOTHER',
            permission: FamilyPermissionLevel.OWNER,
          },
        },
      },
      include: { members: true },
    });
  }

  mine(userId: string) {
    return this.prisma.family.findMany({
      where: { members: { some: { userId } } },
      include: {
        members: true,
        children: true,
        pregnancies: { where: { status: 'ACTIVE' } },
        timeline: { orderBy: { occurredAt: 'desc' }, take: 25 },
      },
      orderBy: { updatedAt: 'desc' },
    });
  }

  async invite(familyId: string, actorId: string, dto: InviteFamilyMemberDto) {
    await this.assertPermission(familyId, actorId, ['OWNER', 'ADMIN']);
    const member = await this.prisma.familyMember.upsert({
      where: { familyId_userId: { familyId, userId: dto.userId } },
      update: { role: dto.role, permission: dto.permission, displayName: dto.displayName },
      create: { familyId, invitedBy: actorId, ...dto },
    });
    await this.notifications.enqueue({
      userId: dto.userId,
      templateKey: 'family.invitation',
      locale: 'en',
      channels: ['system', 'push', 'email'],
      payload: { familyId, memberId: member.id },
      idempotencyKey: `family-invite:${familyId}:${dto.userId}`,
    });
    return member;
  }

  async createPregnancy(familyId: string, userId: string, dto: CreatePregnancyDto) {
    await this.assertPermission(familyId, userId, ['OWNER', 'ADMIN', 'EDITOR']);
    return this.prisma.pregnancyProfile.create({
      data: {
        familyId,
        parentUserId: userId,
        dueDate: dto.dueDate ? new Date(dto.dueDate) : undefined,
        pregnancyNumber: dto.pregnancyNumber,
        medicalContext: (dto.medicalContext ?? {}) as Prisma.InputJsonValue,
        preferences: (dto.preferences ?? {}) as Prisma.InputJsonValue,
      },
    });
  }

  async addTimeline(familyId: string, userId: string, dto: TimelineEventDto) {
    await this.assertPermission(familyId, userId, ['OWNER', 'ADMIN', 'EDITOR']);
    return this.prisma.familyTimelineEvent.create({
      data: {
        familyId,
        actorId: userId,
        eventType: dto.eventType,
        title: dto.title,
        description: dto.description,
        occurredAt: new Date(dto.occurredAt),
        metadata: (dto.metadata ?? {}) as Prisma.InputJsonValue,
      },
    });
  }

  async assertPermission(familyId: string, userId: string, allowed?: string[]) {
    const member = await this.prisma.familyMember.findUnique({
      where: { familyId_userId: { familyId, userId } },
    });
    if (!member) throw new NotFoundException('Family not found');
    if (allowed && !allowed.includes(member.permission)) {
      throw new ForbiddenException('Family permission is insufficient');
    }
    return member;
  }

  async createInvitation(familyId: string, actorId: string, dto: CreateFamilyInvitationDto) {
    await this.assertPermission(familyId, actorId, ['OWNER', 'ADMIN']);
    const token = opaqueToken();
    const invitation = await this.prisma.familyInvitation.create({
      data: {
        familyId,
        invitedBy: actorId,
        email: dto.email?.trim().toLowerCase(),
        phone: dto.phone,
        targetUserId: dto.targetUserId,
        role: dto.role,
        permission: dto.permission ?? 'VIEWER',
        tokenHash: hashToken(token),
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      },
    });
    return { invitation, token };
  }

  async respondInvitation(token: string, userId: string, accept: boolean) {
    const invitation = await this.prisma.familyInvitation.findUnique({
      where: { tokenHash: hashToken(token) },
    });
    if (!invitation || invitation.status !== 'PENDING' || invitation.expiresAt <= new Date()) {
      throw new NotFoundException('Family invitation not found or expired');
    }
    return this.prisma.$transaction(async (tx) => {
      await tx.familyInvitation.update({
        where: { id: invitation.id },
        data: { status: accept ? 'ACCEPTED' : 'REJECTED', respondedAt: new Date(), targetUserId: userId },
      });
      if (!accept) return { accepted: false };
      await tx.familyMember.upsert({
        where: { familyId_userId: { familyId: invitation.familyId, userId } },
        update: { role: invitation.role, permission: invitation.permission },
        create: {
          familyId: invitation.familyId,
          userId,
          role: invitation.role,
          permission: invitation.permission,
          invitedBy: invitation.invitedBy,
        },
      });
      return { accepted: true, familyId: invitation.familyId };
    });
  }

  async changeMember(familyId: string, memberId: string, actorId: string, dto: ChangeFamilyMemberDto) {
    await this.assertPermission(familyId, actorId, ['OWNER', 'ADMIN']);
    return this.prisma.familyMember.update({
      where: { id: memberId },
      data: { role: dto.role, permission: dto.permission },
    });
  }

  async removeMember(familyId: string, memberId: string, actorId: string) {
    await this.assertPermission(familyId, actorId, ['OWNER', 'ADMIN']);
    await this.prisma.familyMember.delete({ where: { id: memberId } });
    return { removed: true };
  }
}
