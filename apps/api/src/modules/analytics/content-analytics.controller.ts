import { Body, Controller, Post } from '@nestjs/common';
import { AnalyticsEventType, Prisma } from '@prisma/client';
import { IsEnum, IsObject, IsOptional, IsString, IsUUID } from 'class-validator';
import { Throttle } from '@nestjs/throttler';
import { PrismaService } from '../../database/prisma.service';

class ContentEventDto {
  @IsEnum(AnalyticsEventType) eventType!: AnalyticsEventType;
  @IsOptional() @IsUUID() contentId?: string;
  @IsOptional() @IsUUID() campaignId?: string;
  @IsOptional() @IsString() country?: string;
  @IsOptional() @IsString() language?: string;
  @IsOptional() @IsString() deviceType?: string;
  @IsOptional() @IsObject() metadata?: Record<string, unknown>;
}

@Controller({ path: 'analytics/content', version: '1' })
export class ContentAnalyticsController {
  constructor(private readonly prisma: PrismaService) {}

  @Post()
  @Throttle({ default: { limit: 120, ttl: 60_000 } })
  track(@Body() dto: ContentEventDto) {
    return this.prisma.contentMetric.create({
      data: {
        ...dto,
        country: dto.country?.toUpperCase(),
        metadata: (dto.metadata ?? {}) as Prisma.InputJsonValue,
      },
    });
  }
}
