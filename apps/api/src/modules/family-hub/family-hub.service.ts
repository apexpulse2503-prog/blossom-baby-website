import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class FamilyHubService {
  constructor(private readonly prisma: PrismaService) {}

  async dashboard(familyId: string, userId: string) {
    const family = await this.prisma.family.findFirst({
      where: { id: familyId, members: { some: { userId } } },
      include: {
        members: true,
        children: true,
        pregnancies: { where: { status: 'ACTIVE' } },
        timeline: { orderBy: { occurredAt: 'desc' }, take: 20 },
        appointments: { where: { startsAt: { gte: new Date() } }, orderBy: { startsAt: 'asc' }, take: 10 },
      },
    });
    if (!family) throw new NotFoundException('Family hub not found');
    const [documents, tasks, calendar, notifications, rewards] = await Promise.all([
      this.prisma.familyDocument.findMany({ where: { familyId }, orderBy: { updatedAt: 'desc' }, take: 10 }),
      this.prisma.familyTask.findMany({ where: { familyId, status: { in: ['OPEN', 'IN_PROGRESS'] } }, orderBy: [{ priority: 'desc' }, { dueAt: 'asc' }], take: 20 }),
      this.prisma.calendarEvent.findMany({ where: { familyId, startsAt: { gte: new Date() } }, orderBy: { startsAt: 'asc' }, take: 20 }),
      this.prisma.notificationReceipt.findMany({ where: { familyId, userId, readAt: null }, orderBy: { createdAt: 'desc' }, take: 20 }),
      this.prisma.rewardAccount.findUnique({ where: { userId } }),
    ]);
    return { family, documents, tasks, calendar, notifications, rewards };
  }
}
