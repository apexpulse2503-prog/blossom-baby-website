import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
@Injectable()
export class HealthcareNetworkService {
  constructor(private readonly prisma: PrismaService) {}
  overview() {
    return Promise.all([
      this.prisma.healthcarePartnerProfile.groupBy({ by: ['type', 'verificationStatus', 'partnershipStatus'], _count: true }),
      this.prisma.healthcareDirectoryProfile.count({ where: { directoryVisible: true } }),
      this.prisma.healthcareReferral.groupBy({ by: ['status', 'type'], _count: true }),
    ]).then(([partners, directoryVisible, referrals]) => ({ partners, directoryVisible, referrals }));
  }
}
