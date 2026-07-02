import { Module } from '@nestjs/common';
import { NotificationsModule } from '../notifications/notifications.module';

@Module({ imports: [NotificationsModule], exports: [NotificationsModule] })
export class NotificationModule {}
