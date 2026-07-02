import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { EmailProvider, EmailStatus, Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { ConsoleEmailProvider } from './providers/console-email.provider';
import type { EmailMessage, EmailProviderAdapter } from './email.types';
import { ResendEmailProvider, SendGridEmailProvider, SmtpEmailProvider } from './providers/production-email.providers';

@Injectable()
export class EmailService {
  private readonly logger = new Logger(EmailService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly config: ConfigService,
    private readonly consoleProvider: ConsoleEmailProvider,
    private readonly resendProvider: ResendEmailProvider,
    private readonly sendgridProvider: SendGridEmailProvider,
    private readonly smtpProvider: SmtpEmailProvider,
  ) {}

  async enqueue(message: EmailMessage) {
    return this.prisma.emailLog.create({
      data: {
        provider: this.providerName(),
        templateKey: message.templateKey,
        recipientEmail: message.to.trim().toLowerCase(),
        recipientName: message.recipientName,
        locale: message.locale,
        subject: message.subject,
        payload: message.payload as Prisma.InputJsonValue,
      },
    });
  }

  async deliverQueued(limit = 50) {
    const jobs = await this.prisma.emailLog.findMany({
      where: { status: EmailStatus.QUEUED, scheduledAt: { lte: new Date() } },
      orderBy: { createdAt: 'asc' },
      take: limit,
    });
    const provider = this.provider();
    for (const job of jobs) {
      const retry = job.attempts + 1 < 5;
      await this.prisma.emailLog.update({
        where: { id: job.id },
        data: { status: EmailStatus.PROCESSING },
      });
      try {
        const result = await provider.send({
          templateKey: job.templateKey,
          to: job.recipientEmail,
          recipientName: job.recipientName ?? undefined,
          locale: job.locale,
          subject: job.subject,
          payload: job.payload as Record<string, unknown>,
        });
        await this.prisma.emailLog.update({
          where: { id: job.id },
          data: {
            status: EmailStatus.SENT,
            providerId: result.providerId,
            sentAt: new Date(),
          },
        });
      } catch (error) {
        this.logger.error(`Email delivery failed for ${job.id}`);
        await this.prisma.emailLog.update({
          where: { id: job.id },
          data: {
            status: retry ? EmailStatus.QUEUED : EmailStatus.FAILED,
            attempts: { increment: 1 },
            scheduledAt: retry ? new Date(Date.now() + Math.min(60, 2 ** job.attempts) * 60_000) : job.scheduledAt,
            errorMessage: error instanceof Error ? error.message : 'Unknown email error',
          },
        });
      }
    }
    return { processed: jobs.length };
  }

  async health() {
    const provider = this.providerName();
    const [queued, failed] = await Promise.all([
      this.prisma.emailLog.count({ where: { status: EmailStatus.QUEUED } }),
      this.prisma.emailLog.count({ where: { status: EmailStatus.FAILED, updatedAt: { gte: new Date(Date.now() - 24 * 60 * 60_000) } } }),
    ]);
    const production = this.config.get<string>('app.environment') === 'production';
    return { status: production && provider === EmailProvider.CONSOLE ? 'down' : failed > 20 ? 'degraded' : 'up', provider, queued, failedLast24Hours: failed };
  }

  private provider(): EmailProviderAdapter {
    const requested = this.providerName();
    if (requested === EmailProvider.RESEND) return this.resendProvider;
    if (requested === EmailProvider.SENDGRID) return this.sendgridProvider;
    if (requested === EmailProvider.SMTP) return this.smtpProvider;
    if (this.config.get<string>('app.environment') === 'production') throw new Error('Production email provider is not configured');
    return this.consoleProvider;
  }

  private providerName() {
    const requested = this.config.get<string>('email.provider', 'CONSOLE').toUpperCase();
    return Object.values(EmailProvider).includes(requested as EmailProvider)
      ? (requested as EmailProvider)
      : EmailProvider.CONSOLE;
  }
}
