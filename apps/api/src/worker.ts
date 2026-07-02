import 'reflect-metadata';
import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { Job, Worker } from 'bullmq';
import { OperationalStatus } from '@prisma/client';
import { AppModule } from './app.module';
import { PrismaService } from './database/prisma.service';
import { EmailService } from './modules/email/email.service';
import { JobsService } from './modules/jobs/jobs.service';
import { QUEUE_NAMES, type QueueName } from './infrastructure/queue/queue.constants';
import { QueueService } from './infrastructure/queue/queue.service';

async function bootstrapWorker() {
  const context = await NestFactory.createApplicationContext(AppModule);
  const config = context.get(ConfigService);
  const prisma = context.get(PrismaService);
  const email = context.get(EmailService);
  const queues = context.get(QueueService);
  const logger = new Logger('Worker');
  const connection = { url: config.getOrThrow<string>('redis.url') };
  const prefix = config.get<string>('queue.prefix', 'blossom');
  const concurrency = config.get<number>('queue.concurrency', 5);

  await context.get(JobsService).registerSchedules();

  const processJob = async (queue: QueueName, job: Job) => {
    const started = Date.now();
    await prisma.jobExecution.updateMany({
      where: { queue, jobId: String(job.id) },
      data: { status: OperationalStatus.RUNNING, startedAt: new Date(), attempts: job.attemptsMade + 1 },
    });
    try {
      const result = queue === 'email' ? await email.deliverQueued() : { accepted: true };
      await prisma.jobExecution.updateMany({
        where: { queue, jobId: String(job.id) },
        data: {
          status: OperationalStatus.SUCCEEDED,
          durationMs: Date.now() - started,
          completedAt: new Date(),
        },
      });
      return result;
    } catch (error) {
      const terminal = job.attemptsMade + 1 >= (job.opts.attempts ?? 1);
      await prisma.jobExecution.updateMany({
        where: { queue, jobId: String(job.id) },
        data: {
          status: OperationalStatus.FAILED,
          error: error instanceof Error ? error.message : String(error),
          durationMs: Date.now() - started,
          completedAt: terminal ? new Date() : undefined,
        },
      });
      if (terminal) {
        await queues.moveToDeadLetter(
          queue,
          job.name,
          job.data as Record<string, unknown>,
          String(job.id),
        );
      }
      throw error;
    }
  };

  const workers = QUEUE_NAMES.map(
    (queue) =>
      new Worker(queue, (job) => processJob(queue, job), { connection, prefix, concurrency }),
  );
  workers.forEach((worker) =>
    worker.on('failed', (job, error) => logger.error(`${worker.name}:${job?.id} ${error.message}`)),
  );
  const shutdown = async () => {
    await Promise.all(workers.map((worker) => worker.close()));
    await context.close();
  };
  process.on('SIGTERM', () => void shutdown());
  process.on('SIGINT', () => void shutdown());
  logger.log(`Workers active for ${QUEUE_NAMES.join(', ')}`);
}

void bootstrapWorker();
