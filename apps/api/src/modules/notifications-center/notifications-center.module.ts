import { Module } from '@nestjs/common';
import { NotificationsCenterController } from './notifications-center.controller';
import { NotificationsCenterService } from './notifications-center.service';
@Module({ controllers: [NotificationsCenterController], providers: [NotificationsCenterService] })
export class NotificationsCenterModule {}
