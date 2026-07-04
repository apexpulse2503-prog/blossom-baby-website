import { Module } from '@nestjs/common';
import { FamilyModule } from '../family/family.module';
import { CalendarController } from './calendar.controller';
import { CalendarService } from './calendar.service';
@Module({ imports: [FamilyModule], controllers: [CalendarController], providers: [CalendarService] })
export class CalendarModule {}
