import { Module } from '@nestjs/common';
import { ContentAnalyticsController } from './content-analytics.controller';

@Module({ controllers: [ContentAnalyticsController] })
export class ContentAnalyticsModule {}
