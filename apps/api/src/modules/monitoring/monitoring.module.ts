import { Module } from '@nestjs/common';
import { StorageModule } from '../storage/storage.module';
import { DeploymentModule } from '../deployment/deployment.module';
import { MonitoringController } from './monitoring.controller';
import { MonitoringService } from './monitoring.service';
import { TelemetryService } from './telemetry.service';
import { EmailModule } from '../email/email.module';

@Module({
  imports: [StorageModule, DeploymentModule, EmailModule],
  controllers: [MonitoringController],
  providers: [MonitoringService, TelemetryService],
  exports: [MonitoringService, TelemetryService],
})
export class MonitoringModule {}
