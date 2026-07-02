import { Injectable } from '@nestjs/common';
import { QueueService } from '../../infrastructure/queue/queue.service';

@Injectable()
export class JobsService {
  constructor(private readonly queues: QueueService) {}

  async registerSchedules() {
    await Promise.all([
      this.queues.schedule('email', 'deliver-pending', {}, '*/1 * * * *'),
      this.queues.schedule('analytics', 'aggregate-hourly', {}, '5 * * * *'),
      this.queues.schedule('reports', 'daily-operational-report', {}, '15 2 * * *'),
      this.queues.schedule('media', 'cleanup-stale-uploads', {}, '45 3 * * *'),
      this.queues.schedule('automation', 'run-due-rules', {}, '*/1 * * * *'),
      this.queues.schedule('webhooks', 'retry-due-deliveries', {}, '*/1 * * * *'),
      this.queues.schedule('integrations', 'sync-due-connections', {}, '*/15 * * * *'),
    ]);
  }
}
