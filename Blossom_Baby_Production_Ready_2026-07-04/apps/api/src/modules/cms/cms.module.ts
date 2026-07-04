import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { PermissionsModule } from '../permissions/permissions.module';
import { CmsController } from './cms.controller';
import { CmsService } from './cms.service';
import { CmsHardeningController } from './cms-hardening.controller';
import { CmsHardeningService } from './cms-hardening.service';

@Module({
  imports: [AuthModule, PermissionsModule],
  controllers: [CmsController, CmsHardeningController],
  providers: [CmsService, CmsHardeningService],
  exports: [CmsService],
})
export class CmsModule {}
