import { Injectable } from '@nestjs/common';
import { OperationalStatus, Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { QueueService } from '../../infrastructure/queue/queue.service';
import type { CreateAutomationDto } from '../orchestration/dto/orchestration.dto';
@Injectable()
export class SmartAutomationService {
  constructor(private readonly prisma: PrismaService, private readonly queues: QueueService) {}
  create(userId: string, dto: CreateAutomationDto) {
    return this.prisma.automationRule.create({ data: {
      familyId: dto.familyId, name: dto.name, trigger: dto.trigger,
      conditions: (dto.conditions ?? {}) as Prisma.InputJsonValue,
      actions: dto.actions as Prisma.InputJsonValue, schedule: dto.schedule,
      status: dto.status ?? 'ACTIVE', createdBy: userId,
    } });
  }
  list(familyId?: string) {
    return this.prisma.automationRule.findMany({ where: { familyId }, include: { runs: { orderBy: { createdAt: 'desc' }, take: 10 } }, orderBy: { createdAt: 'desc' } });
  }
  async trigger(ruleId: string, input: Record<string, unknown> = {}) {
    const run = await this.prisma.automationRun.create({ data: { ruleId, status: OperationalStatus.QUEUED, input: input as Prisma.InputJsonValue } });
    await this.queues.add('automation', 'execute-rule', { ruleId, runId: run.id, input }, { jobId: `automation:${run.id}` });
    return run;
  }
}
