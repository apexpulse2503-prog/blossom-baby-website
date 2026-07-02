import { Module } from '@nestjs/common';
import { SmartAutomationController } from './smart-automation.controller';
import { SmartAutomationService } from './smart-automation.service';
@Module({ controllers: [SmartAutomationController], providers: [SmartAutomationService], exports: [SmartAutomationService] })
export class SmartAutomationModule {}
