import { Module } from '@nestjs/common';
import { FamilyModule } from '../family/family.module';
import { TasksController } from './tasks.controller';
import { TasksService } from './tasks.service';
@Module({ imports: [FamilyModule], controllers: [TasksController], providers: [TasksService] })
export class TasksModule {}
