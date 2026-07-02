import { Module } from '@nestjs/common';
import { ContentAnalyticsModule } from './content-analytics.module';
import { EventsModule } from '../events/events.module';
import { BusinessIntelligenceModule } from '../business-intelligence/business-intelligence.module';
@Module({ imports: [ContentAnalyticsModule, EventsModule, BusinessIntelligenceModule], exports: [ContentAnalyticsModule, EventsModule, BusinessIntelligenceModule] })
export class AnalyticsModule {}
