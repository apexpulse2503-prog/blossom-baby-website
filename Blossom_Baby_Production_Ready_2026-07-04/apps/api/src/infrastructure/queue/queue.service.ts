import { Injectable, Logger, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Queue, type JobsOptions } from 'bullmq';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { QUEUE_NAMES, type QueueName } from './queue.constants';

@Injectable()
export class QueueService implements OnModuleDestroy {
  private readonly logger = new Logger(QueueService.name);
  private readonly queues = new Map<QueueName, Queue>();
  private readonly deadLetters = new Map<QueueName, Queue>();
  private readonly enabled: boolean;

  constructor(
    private readonly config: ConfigService,
    private readonly prisma: PrismaService,
  ) {
    this.enabled = config.get<boolean>('queue.enabled', true);
    if (!this.enabled) return;
    const connection = { url: config.getOrThrow<string>('redis.url') };
    const prefix = config.get<string>('queue.prefix', 'blossom');
    for (const name of QUEUE_NAMES) {
      this.queues.set(
        name,
        new Queue(name, {
          connection,
          prefix,
          defaultJobOptions: {
            attempts: 5,
            backoff: { type: 'exponential', delay: 1_000 },
            removeOnComplete: { age: 86_400, count: 10_000 },
            removeOnFail: false,
          },
        }),
      );
      this.deadLetters.set(
        name,
        new Queue(`${name}:dead-letter`, { connection, prefix }),
      );
    }
  }

  async add(
    queue: QueueName,
    name: string,
    data: Record<string, unknown>,
    options: JobsOptions = {},
  ) {
    if (!this.enabled) return { id: 'queue-disabled', queue, name };
    const job = await this.get(queue).add(name, data, options);
    await this.prisma.jobExecution.upsert({
      where: { queue_jobId: { queue, jobId: String(job.id) } },
      update: {},
      create: {
        queue,
        jobId: String(job.id),
        name,
        metadata: data as Prisma.InputJsonValue,
      },
    });
    return { id: String(job.id), queue, name };
  }

  async schedule(queue: QueueName, name: string, data: Record<string, unknown>, cron: string) {
    return this.add(queue, name, data, {
      repeat: { pattern: cron },
      jobId: `schedule:${queue}:${name}`,
    });
  }

  async health() {
    if (!this.enabled) return { enabled: false, status: 'disabled', queues: [] };
    const queues = await Promise.all(
      [...this.queues.entries()].map(async ([name, queue]) => ({
        name,
        ...(await queue.getJobCounts('waiting', 'active', 'delayed', 'failed', 'completed')),
        deadLetter: await this.deadLetters.get(name)?.getJobCountByTypes('waiting', 'delayed'),
      })),
    );
    return { enabled: true, status: 'up', queues };
  }

  get(name: QueueName) {
    const queue = this.queues.get(name);
    if (!queue) throw new Error(`Queue ${name} is not configured`);
    return queue;
  }

  async moveToDeadLetter(name: QueueName, jobName: string, data: Record<string, unknown>, id: string) {
    const queue = this.deadLetters.get(name);
    if (!queue) throw new Error(`Dead-letter queue ${name} is not configured`);
    return queue.add(jobName, data, { jobId: `dlq:${id}`, removeOnComplete: false });
  }

  async onModuleDestroy() {
    await Promise.all(
      [...this.queues.values(), ...this.deadLetters.values()].map((queue) => queue.close()),
    );
    this.logger.log('Queue connections closed');
  }
}
