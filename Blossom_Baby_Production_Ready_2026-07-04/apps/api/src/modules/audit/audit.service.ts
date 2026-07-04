import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class AuditService {
  constructor(private readonly prisma: PrismaService) {}

  record(input: {
    actorId?: string;
    event: string;
    resource?: string;
    resourceId?: string;
    requestId?: string;
    ipHash?: string;
    metadata?: Record<string, unknown>;
  }) {
    return this.prisma.auditLog.create({
      data: { ...input, metadata: (input.metadata ?? {}) as Prisma.InputJsonValue },
    });
  }

  list(take = 100) {
    return this.prisma.auditLog.findMany({
      orderBy: { occurredAt: 'desc' },
      take: Math.min(take, 500),
    });
  }
}
