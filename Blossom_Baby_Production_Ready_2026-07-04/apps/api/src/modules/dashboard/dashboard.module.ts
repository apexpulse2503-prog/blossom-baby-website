import { Module } from '@nestjs/common';
import { BusinessIntelligenceModule } from '../business-intelligence/business-intelligence.module';
import { EcosystemDashboardController } from './ecosystem-dashboard.controller';
import { EcosystemDashboardService } from './ecosystem-dashboard.service';
@Module({
  imports: [BusinessIntelligenceModule],
  controllers: [EcosystemDashboardController],
  providers: [EcosystemDashboardService],
  exports: [BusinessIntelligenceModule, EcosystemDashboardService],
})
export class DashboardModule {}
