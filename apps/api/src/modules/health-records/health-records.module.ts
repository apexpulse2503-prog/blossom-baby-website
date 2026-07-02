import { Module } from '@nestjs/common';
import { FamilyModule } from '../family/family.module';
import { HealthRecordsController } from './health-records.controller';
import { HealthRecordsService } from './health-records.service';
@Module({ imports: [FamilyModule], controllers: [HealthRecordsController], providers: [HealthRecordsService] })
export class HealthRecordsModule {}
