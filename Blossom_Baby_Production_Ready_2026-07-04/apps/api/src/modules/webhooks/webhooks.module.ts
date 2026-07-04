import { Module } from '@nestjs/common';
import { WebhooksController } from './webhooks.controller';
import { WebhookExecutionService } from './webhook-execution.service';

@Module({ controllers: [WebhooksController], providers: [WebhookExecutionService], exports: [WebhookExecutionService] })
export class WebhooksModule {}
