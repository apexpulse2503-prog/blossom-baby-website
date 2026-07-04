import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { PermissionsModule } from '../permissions/permissions.module';
import { AdvertisingModule } from '../advertising/advertising.module';
import { MonetizationController } from './monetization.controller';
import { MonetizationService } from './monetization.service';

@Module({ imports: [AuthModule, PermissionsModule, AdvertisingModule], controllers: [MonetizationController], providers: [MonetizationService], exports: [MonetizationService] })
export class MonetizationModule {}
