import { ForbiddenException, Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { NotificationsService } from '../notifications/notifications.service';
import type { CreateThreadDto, SendMessageDto } from '../ecosystem/dto/ecosystem.dto';

@Injectable()
export class MessagingService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly notifications: NotificationsService,
  ) {}

  threads(userId: string) {
    return this.prisma.messageThread.findMany({
      where: { participants: { some: { userId } } },
      include: {
        participants: true,
        messages: { orderBy: { createdAt: 'desc' }, take: 1 },
      },
      orderBy: { lastMessageAt: 'desc' },
    });
  }

  create(userId: string, dto: CreateThreadDto) {
    const participants = [...new Set([userId, ...dto.participantIds])];
    return this.prisma.messageThread.create({
      data: {
        createdBy: userId,
        title: dto.title,
        type: dto.type ?? (participants.length > 2 ? 'group' : 'private'),
        participants: { create: participants.map((participantId) => ({ userId: participantId })) },
      },
      include: { participants: true },
    });
  }

  async send(threadId: string, userId: string, dto: SendMessageDto) {
    const participant = await this.prisma.messageParticipant.findUnique({
      where: { threadId_userId: { threadId, userId } },
    });
    if (!participant) throw new ForbiddenException('Thread access denied');
    const message = await this.prisma.$transaction(async (tx) => {
      const created = await tx.message.create({
        data: {
          threadId,
          senderId: userId,
          content: dto.content,
          attachments: (dto.attachments ?? []) as Prisma.InputJsonValue,
        },
      });
      await tx.messageThread.update({ where: { id: threadId }, data: { lastMessageAt: new Date() } });
      return created;
    });
    const recipients = await this.prisma.messageParticipant.findMany({
      where: { threadId, userId: { not: userId } },
    });
    await Promise.all(recipients.map((recipient) => this.notifications.enqueue({
      userId: recipient.userId,
      templateKey: 'messaging.new_message',
      locale: 'en',
      channels: ['system', 'push'],
      payload: { threadId, messageId: message.id },
      idempotencyKey: `message:${message.id}:${recipient.userId}`,
    })));
    return message;
  }
}
