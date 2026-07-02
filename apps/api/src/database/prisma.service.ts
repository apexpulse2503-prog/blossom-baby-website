import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(PrismaService.name);

  constructor() {
    super({
      log:
        process.env.NODE_ENV === 'development'
          ? [
              { emit: 'event', level: 'query' },
              { emit: 'event', level: 'error' },
              { emit: 'event', level: 'warn' },
            ]
          : [{ emit: 'event', level: 'error' }],
    });
  }

  async onModuleInit() {
    this.$on('error' as never, (event: { message: string }) => this.logger.error(event.message));
    this.$on('warn' as never, (event: { message: string }) => this.logger.warn(event.message));
    if (process.env.NODE_ENV === 'development') {
      this.$on(
        'query' as never,
        (event: { query: string; duration: number }) =>
          this.logger.debug(
            JSON.stringify({
              event: 'database_query',
              durationMs: event.duration,
              statement: event.query.slice(0, 500),
            }),
          ),
      );
    }
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
