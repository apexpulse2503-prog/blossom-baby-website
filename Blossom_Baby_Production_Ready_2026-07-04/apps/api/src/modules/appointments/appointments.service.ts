import { BadRequestException, Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { NotificationsService } from '../notifications/notifications.service';
import type { CreateAppointmentDto } from '../ecosystem/dto/ecosystem.dto';
import { QueueService } from '../../infrastructure/queue/queue.service';

@Injectable()
export class AppointmentsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly notifications: NotificationsService,
    private readonly queues: QueueService,
  ) {}

  async create(userId: string, dto: CreateAppointmentDto) {
    const startsAt = new Date(dto.startsAt);
    const endsAt = new Date(dto.endsAt);
    if (endsAt <= startsAt) throw new BadRequestException('Appointment end must follow start');
    const appointment = await this.prisma.appointment.create({
      data: {
        familyId: dto.familyId,
        childId: dto.childId,
        patientUserId: userId,
        providerId: dto.providerId,
        type: dto.type,
        startsAt,
        endsAt,
        timezone: dto.timezone,
        reason: dto.reason,
        reminderConfig: (dto.reminderConfig ?? {}) as Prisma.InputJsonValue,
      },
    });
    await this.notifications.enqueue({
      userId,
      templateKey: 'appointments.requested',
      locale: 'en',
      channels: ['system', 'push', 'email'],
      payload: { appointmentId: appointment.id, startsAt: appointment.startsAt.toISOString() },
      idempotencyKey: `appointment:${appointment.id}:requested`,
    });
    const reminderAt = startsAt.getTime() - 24 * 60 * 60 * 1000;
    if (reminderAt > Date.now()) {
      await this.queues.add(
        'notifications',
        'appointment-reminder',
        { appointmentId: appointment.id, userId },
        { delay: reminderAt - Date.now(), jobId: `appointment-reminder:${appointment.id}` },
      );
    }
    return appointment;
  }

  mine(userId: string) {
    return this.prisma.appointment.findMany({
      where: { patientUserId: userId },
      include: { session: true },
      orderBy: { startsAt: 'asc' },
    });
  }

  admin() {
    return this.prisma.appointment.findMany({
      include: { session: true },
      orderBy: { startsAt: 'asc' },
      take: 500,
    });
  }
}
