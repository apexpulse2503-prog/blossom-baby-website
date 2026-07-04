import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import type { DirectoryQueryDto, UpsertDirectoryProfileDto } from '../orchestration/dto/orchestration.dto';

@Injectable()
export class DirectoryService {
  constructor(private readonly prisma: PrismaService) {}
  search(query: DirectoryQueryDto) {
    return this.prisma.healthcareDirectoryProfile.findMany({
      where: {
        directoryVisible: true,
        ...(query.country ? { serviceCountries: { has: query.country.toUpperCase() } } : {}),
        ...(query.language ? { languages: { has: query.language } } : {}),
        ...(query.specialization ? { specializations: { has: query.specialization } } : {}),
      },
      orderBy: [{ ratingAverage: 'desc' }, { updatedAt: 'desc' }],
      take: query.limit,
    }).then(async (profiles) => {
      const partners = await this.prisma.healthcarePartnerProfile.findMany({
        where: {
          id: { in: profiles.map((item) => item.partnerProfileId) },
          ...(query.q ? { OR: [{ name: { contains: query.q, mode: 'insensitive' } }, { specialization: { contains: query.q, mode: 'insensitive' } }] } : {}),
          ...(query.type ? { type: query.type as never } : {}),
          ...(query.verificationStatus ? { verificationStatus: query.verificationStatus as never } : {}),
          ...(query.partnershipStatus ? { partnershipStatus: query.partnershipStatus as never } : {}),
        },
      });
      const byId = new Map(partners.map((partner) => [partner.id, partner]));
      return profiles.flatMap((profile) => byId.has(profile.partnerProfileId) ? [{ ...profile, partner: byId.get(profile.partnerProfileId) }] : []);
    });
  }
  upsert(dto: UpsertDirectoryProfileDto) {
    return this.prisma.healthcareDirectoryProfile.upsert({
      where: { partnerProfileId: dto.partnerProfileId },
      update: {
        slug: dto.slug, languages: dto.languages, specializations: dto.specializations,
        serviceCountries: dto.serviceCountries?.map((value) => value.toUpperCase()),
        address: dto.address as Prisma.InputJsonValue | undefined,
        acceptingReferrals: dto.acceptingReferrals, directoryVisible: dto.directoryVisible,
        recommendationData: dto.recommendationData as Prisma.InputJsonValue | undefined,
      },
      create: {
        partnerProfileId: dto.partnerProfileId, slug: dto.slug,
        languages: dto.languages ?? [], specializations: dto.specializations ?? [],
        serviceCountries: dto.serviceCountries?.map((value) => value.toUpperCase()) ?? [],
        address: (dto.address ?? {}) as Prisma.InputJsonValue,
        acceptingReferrals: dto.acceptingReferrals ?? false, directoryVisible: dto.directoryVisible ?? false,
        recommendationData: (dto.recommendationData ?? {}) as Prisma.InputJsonValue,
      },
    });
  }
}
