import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { TrackEventBatchDto } from './dto/events.dto';
import { EventsService } from './events.service';

@Controller({ path: 'analytics/events', version: '1' })
export class EventsController {
  constructor(private readonly events: EventsService) {}

  @Post()
  @HttpCode(202)
  @Throttle({ default: { limit: 240, ttl: 60_000 } })
  ingest(@Body() dto: TrackEventBatchDto) {
    return this.events.ingest(dto.events);
  }
}
