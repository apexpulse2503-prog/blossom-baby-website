import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { QueueService } from '../../infrastructure/queue/queue.service';
import { FamilyService } from '../family/family.service';
import type { CreateCalendarEventDto } from '../orchestration/dto/orchestration.dto';
@Injectable()
export class CalendarService {
  constructor(private readonly prisma: PrismaService, private readonly families: FamilyService, private readonly queues: QueueService) {}
  async create(userId: string, dto: CreateCalendarEventDto) {
    await this.families.assertPermission(dto.familyId, userId, ['OWNER', 'ADMIN', 'EDITOR']);
    const event = await this.prisma.calendarEvent.create({ data: {
      familyId: dto.familyId, childId: dto.childId, appointmentId: dto.appointmentId,
      type: dto.type, title: dto.title, description: dto.description, startsAt: new Date(dto.startsAt),
      endsAt: dto.endsAt ? new Date(dto.endsAt) : undefined, timezone: dto.timezone,
      recurrenceRule: dto.recurrenceRule, reminderRules: (dto.reminderRules ?? []) as Prisma.InputJsonValue, createdBy: userId,
    } });
    for (const [index, rule] of (dto.reminderRules ?? []).entries()) {
      const minutes = typeof rule.minutesBefore === 'number' ? rule.minutesBefore : 0;
      const delay = event.startsAt.getTime() - minutes * 60_000 - Date.now();
      if (delay > 0) await this.queues.add('notifications', 'calendar-reminder', { eventId: event.id, userId }, { delay, jobId: `calendar:${event.id}:${index}` });
    }
    return event;
  }
  async list(familyId: string, userId: string, from?: string, to?: string) {
    await this.families.assertPermission(familyId, userId);
    return this.prisma.calendarEvent.findMany({ where: { familyId, startsAt: { gte: from ? new Date(from) : undefined, lte: to ? new Date(to) : undefined } }, orderBy: { startsAt: 'asc' } });
  }
}
