import { Injectable } from '@nestjs/common';
import { PaymentStatus, Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import type { CreatePaymentDto } from '../ecosystem/dto/ecosystem.dto';

@Injectable()
export class PaymentsService {
  constructor(private readonly prisma: PrismaService) {}

  create(userId: string, dto: CreatePaymentDto) {
    return this.prisma.paymentTransaction.upsert({
      where: { idempotencyKey: dto.idempotencyKey },
      update: {},
      create: {
        userId,
        orderId: dto.orderId,
        subscriptionId: dto.subscriptionId,
        provider: dto.provider,
        status: PaymentStatus.CREATED,
        amount: new Prisma.Decimal(dto.amount),
        currency: dto.currency?.toUpperCase() ?? 'USD',
        idempotencyKey: dto.idempotencyKey,
        metadata: {
          ...(dto.metadata ?? {}),
          adapterStatus: 'provider-connection-required',
        },
      },
    });
  }

  mine(userId: string) {
    return this.prisma.paymentTransaction.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: 100,
    });
  }

  dashboard() {
    return this.prisma.paymentTransaction.groupBy({
      by: ['provider', 'status', 'currency'],
      _count: true,
      _sum: { amount: true },
    });
  }

  providers() {
    return {
      stripe: { prepared: true, connected: false },
      paypal: { prepared: true, connected: false },
      applePay: { prepared: true, connected: false },
      googlePay: { prepared: true, connected: false },
      regional: { prepared: true, connected: false },
    };
  }
}
