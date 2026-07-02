import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { EncryptionService } from '../../common/security/encryption.service';
import type { CreateHealthcareSessionDto } from '../ecosystem/dto/ecosystem.dto';

@Injectable()
export class TelemedicineService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly encryption: EncryptionService,
  ) {}

  prepare(appointmentId: string, dto: CreateHealthcareSessionDto) {
    return this.prisma.healthcareSession.upsert({
      where: { appointmentId },
      update: {
        secureRoomReference: dto.secureRoomReference,
        encryptedNotes: dto.notes ? this.encryption.encrypt(dto.notes) : undefined,
        consentVersion: dto.consentVersion,
      },
      create: {
        appointmentId,
        secureRoomReference: dto.secureRoomReference,
        encryptedNotes: dto.notes ? this.encryption.encrypt(dto.notes) : undefined,
        consentVersion: dto.consentVersion,
        metadata: {
          videoProvider: 'adapter-required',
          medicalDocuments: 'future-secure-storage',
        },
      },
    });
  }

  dashboard() {
    return this.prisma.healthcareSession.findMany({
      include: { appointment: true },
      orderBy: { appointment: { startsAt: 'desc' } },
      take: 200,
    });
  }
}
