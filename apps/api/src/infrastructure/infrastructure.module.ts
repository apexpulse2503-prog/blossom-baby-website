import { Module } from '@nestjs/common';
import { CacheModule } from './cache/cache.module';
import { QueueModule } from './queue/queue.module';
import { MonitoringModule } from '../modules/monitoring/monitoring.module';
import { AuditModule } from '../modules/audit/audit.module';
import { BackupsModule } from '../modules/backups/backups.module';
import { JobsModule } from '../modules/jobs/jobs.module';
import { DeploymentModule } from '../modules/deployment/deployment.module';
import { SettingsModule } from '../modules/settings/settings.module';
import { NotificationModule } from '../modules/notification/notification.module';
import { FeatureFlagsModule } from '../modules/feature-flags/feature-flags.module';
import { StorageModule } from '../modules/storage/storage.module';

@Module({
  imports: [
    CacheModule,
    QueueModule,
    MonitoringModule,
    AuditModule,
    BackupsModule,
    JobsModule,
    DeploymentModule,
    SettingsModule,
    NotificationModule,
    FeatureFlagsModule,
    StorageModule,
  ],
  exports: [CacheModule, QueueModule, MonitoringModule, AuditModule, JobsModule],
})
export class InfrastructureModule {}
