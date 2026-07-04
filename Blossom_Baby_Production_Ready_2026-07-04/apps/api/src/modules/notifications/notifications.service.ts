import { Injectable } from '@nestjs/common';
import { NotificationChannel, Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import type { NotificationMessage, NotificationProvider } from './notifications.types';
import { QueueService } from '../../infrastructure/queue/queue.service';

@Injectable()
export class NotificationsService implements NotificationProvider {
  constructor(
    private readonly prisma: PrismaService,
    private readonly queue: QueueService,
  ) {}

  async enqueue(message: NotificationMessage) {
    const notification = await this.prisma.notification.create({
      data: {
        userId: message.userId,
        templateKey: message.templateKey,
        locale: message.locale,
        channels: message.channels.map((channel) => channel.toUpperCase()) as NotificationChannel[],
        payload: message.payload as Prisma.InputJsonValue,
        idempotencyKey: message.idempotencyKey,
      },
    });
    if (message.userId) {
      await this.prisma.notificationReceipt.upsert({
        where: { notificationId_userId: { notificationId: notification.id, userId: message.userId } },
        update: {},
        create: {
          notificationId: notification.id,
          userId: message.userId,
          familyId: message.familyId,
          category: message.category ?? 'system',
        },
      });
    }
    await this.queue.add(
      'notifications',
      'deliver',
      { notificationId: notification.id },
      { jobId: `notification:${notification.id}` },
    );
    return { id: notification.id };
  }
}
