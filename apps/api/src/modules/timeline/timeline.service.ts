import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { FamilyService } from '../family/family.service';
import type { CursorQueryDto } from '../orchestration/dto/orchestration.dto';

@Injectable()
export class TimelineService {
  constructor(private readonly prisma: PrismaService, private readonly families: FamilyService) {}

  async unified(familyId: string, userId: string, query: CursorQueryDto) {
    await this.families.assertPermission(familyId, userId);
    const before = query.before ? new Date(query.before) : new Date();
    const [events, children, appointments, documents, tasks, achievements] = await Promise.all([
      this.prisma.familyTimelineEvent.findMany({ where: { familyId, occurredAt: { lt: before } }, orderBy: { occurredAt: 'desc' }, take: query.limit }),
      this.prisma.childRecord.findMany({ where: { child: { familyId }, occurredAt: { lt: before } }, orderBy: { occurredAt: 'desc' }, take: query.limit }),
      this.prisma.appointment.findMany({ where: { familyId, startsAt: { lt: before } }, orderBy: { startsAt: 'desc' }, take: query.limit }),
      this.prisma.familyDocument.findMany({ where: { familyId, createdAt: { lt: before } }, orderBy: { createdAt: 'desc' }, take: query.limit }),
      this.prisma.familyTask.findMany({ where: { familyId, createdAt: { lt: before } }, orderBy: { createdAt: 'desc' }, take: query.limit }),
      this.prisma.userAchievement.findMany({ where: { userId, awardedAt: { not: null, lt: before } }, include: { achievement: true }, take: query.limit }),
    ]);
    return [
      ...events.map((item) => ({ kind: item.eventType, at: item.occurredAt, item })),
      ...children.map((item) => ({ kind: `child.${item.type.toLowerCase()}`, at: item.occurredAt, item })),
      ...appointments.map((item) => ({ kind: 'appointment', at: item.startsAt, item })),
      ...documents.map((item) => ({ kind: `document.${item.type.toLowerCase()}`, at: item.createdAt, item })),
      ...tasks.map((item) => ({ kind: 'task', at: item.createdAt, item })),
      ...achievements.map((item) => ({ kind: 'achievement', at: item.awardedAt, item })),
    ].sort((a, b) => Number(b.at) - Number(a.at)).slice(0, query.limit);
  }
}
