import { Module } from '@nestjs/common';
import { IdentityPlatformController } from './identity-platform.controller';
import { IdentityPlatformService } from './identity-platform.service';
import {
  PermissionsManagementController,
  PreferencesController,
  RolesManagementController,
  SecurityManagementController,
} from './identity-alias.controllers';
@Module({
  controllers: [
    IdentityPlatformController,
    PreferencesController,
    SecurityManagementController,
    RolesManagementController,
    PermissionsManagementController,
  ],
  providers: [IdentityPlatformService],
  exports: [IdentityPlatformService],
})
export class IdentityPlatformModule {}
