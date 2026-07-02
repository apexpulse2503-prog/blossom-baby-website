import { Module } from '@nestjs/common';
import { BusinessIntelligenceModule } from '../business-intelligence/business-intelligence.module';
@Module({ imports: [BusinessIntelligenceModule], exports: [BusinessIntelligenceModule] })
export class ReportsModule {}
