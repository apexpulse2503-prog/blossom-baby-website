import { Module } from '@nestjs/common';
import { FamilyModule } from '../family/family.module';
import { TimelineController } from './timeline.controller';
import { TimelineService } from './timeline.service';
@Module({ imports: [FamilyModule], controllers: [TimelineController], providers: [TimelineService] })
export class TimelineModule {}
