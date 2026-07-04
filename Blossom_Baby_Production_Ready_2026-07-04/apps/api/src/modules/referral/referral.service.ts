import { Injectable } from '@nestjs/common';
import { createHash, randomBytes } from 'node:crypto';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import type { CreateReferralDto, InviteReferralDto } from '../ecosystem/dto/ecosystem.dto';

@Injectable()
export class ReferralService {
  constructor(private readonly prisma: PrismaService) {}

  create(userId: string, dto: CreateReferralDto) {
    return this.prisma.referral.create({
      data: {
        referrerId: userId,
        code: randomBytes(9).toString('base64url'),
        campaign: dto.campaign,
        country: dto.country?.toUpperCase(),
        expiresAt: dto.expiresAt ? new Date(dto.expiresAt) : undefined,
      },
    });
  }

  mine(userId: string) {
    return this.prisma.referral.findMany({
      where: { referrerId: userId },
      include: { invitations: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  invite(referralId: string, dto: InviteReferralDto) {
    return this.prisma.referralInvitation.create({
      data: {
        referralId,
        emailHash: dto.email
          ? createHash('sha256').update(dto.email.trim().toLowerCase()).digest('hex')
          : undefined,
        metadata: (dto.metadata ?? {}) as Prisma.InputJsonValue,
      },
    });
  }

  dashboard() {
    return this.prisma.referral.groupBy({
      by: ['status'],
      _count: true,
      _sum: { clicks: true, conversions: true },
    });
  }
}
