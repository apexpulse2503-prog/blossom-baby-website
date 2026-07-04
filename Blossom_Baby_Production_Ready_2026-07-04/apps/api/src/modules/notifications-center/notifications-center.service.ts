import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
@Injectable()
export class NotificationsCenterService {
  constructor(private readonly prisma: PrismaService) {}
  list(userId: string, unreadOnly = false) {
    return this.prisma.notification.findMany({
      where: { userId, ...(unreadOnly ? { id: { notIn: [] } } : {}) },
      orderBy: { createdAt: 'desc' }, take: 200,
    }).then(async (notifications) => {
      const receipts = await this.prisma.notificationReceipt.findMany({ where: { userId, notificationId: { in: notifications.map((item) => item.id) } } });
      const byId = new Map(receipts.map((item) => [item.notificationId, item]));
      return notifications.map((notification) => ({ ...notification, receipt: byId.get(notification.id) ?? null }))
        .filter((item) => !unreadOnly || !item.receipt?.readAt);
    });
  }
  markRead(notificationId: string, userId: string) {
    return this.prisma.notificationReceipt.upsert({
      where: { notificationId_userId: { notificationId, userId } },
      update: { readAt: new Date() },
      create: { notificationId, userId, readAt: new Date() },
    });
  }
}
