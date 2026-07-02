import { Body, Controller, Headers, HttpCode, HttpStatus, Post, Req } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import type { Request } from 'express';
import { WebhookExecutionService } from './webhook-execution.service';

@ApiTags('webhooks')
@Controller({ path: 'webhooks', version: '1' })
export class WebhooksController {
  constructor(private readonly webhooks: WebhookExecutionService) {}

  @Post('stripe') @HttpCode(HttpStatus.ACCEPTED)
  stripe(@Req() req: Request & { rawBody?: Buffer }, @Headers('stripe-signature') signature: string | undefined, @Headers('stripe-event-id') eventId: string | undefined, @Body() payload: Record<string, unknown>) { return this.webhooks.receive('stripe', { signature, eventId, eventType: typeof payload.type === 'string' ? payload.type : undefined, payload, rawPayload: req.rawBody }); }
  @Post('paypal') @HttpCode(HttpStatus.ACCEPTED)
  paypal(@Req() req: Request & { rawBody?: Buffer }, @Headers('paypal-transmission-id') eventId: string | undefined, @Headers('paypal-transmission-sig') signature: string | undefined, @Body() payload: Record<string, unknown>) { return this.webhooks.receive('paypal', { signature, eventId, eventType: typeof payload.event_type === 'string' ? payload.event_type : undefined, payload, rawPayload: req.rawBody }); }
  @Post('email') @HttpCode(HttpStatus.ACCEPTED)
  email(@Req() req: Request & { rawBody?: Buffer }, @Headers('x-event-id') eventId: string | undefined, @Headers('x-webhook-signature') signature: string | undefined, @Body() payload: Record<string, unknown>) { return this.webhooks.receive('email', { signature, eventId, eventType: typeof payload.type === 'string' ? payload.type : undefined, payload, rawPayload: req.rawBody }); }
  @Post('internal') @HttpCode(HttpStatus.ACCEPTED)
  internal(@Req() req: Request & { rawBody?: Buffer }, @Headers('x-event-id') eventId: string | undefined, @Headers('x-webhook-signature') signature: string | undefined, @Body() payload: Record<string, unknown>) { return this.webhooks.receive('internal', { signature, eventId, eventType: typeof payload.type === 'string' ? payload.type : undefined, payload, rawPayload: req.rawBody }); }
}
