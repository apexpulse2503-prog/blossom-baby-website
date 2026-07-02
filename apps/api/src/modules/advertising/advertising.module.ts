import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { PermissionsModule } from '../permissions/permissions.module';
import { AdvertisingController } from './advertising.controller';
import { AdvertisingService } from './advertising.service';

@Module({
  imports: [AuthModule, PermissionsModule],
  controllers: [AdvertisingController],
  providers: [AdvertisingService],
  exports: [AdvertisingService],
})
export class AdvertisingModule {}
