import { Injectable } from '@nestjs/common';
import { Prisma, SecuritySeverity } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class SecurityEventsService {
  constructor(private readonly prisma: PrismaService) {}

  record(input: {
    type: string;
    severity?: SecuritySeverity;
    actorId?: string;
    ipHash?: string;
    requestId?: string;
    metadata?: Record<string, unknown>;
  }) {
    return this.prisma.securityEvent.create({
      data: {
        ...input,
        metadata: (input.metadata ?? {}) as Prisma.InputJsonValue,
      },
    });
  }
}
