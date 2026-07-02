import { Body, Controller, Get, Post, Put, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Permissions } from '../../common/decorators/permissions.decorator';
import type { AuthenticatedUser } from '../../common/types/request-with-context';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PermissionsGuard } from '../permissions/permissions.guard';
import {
  AssignRoleDto,
  BlockDeviceDto,
  CreatePermissionDto,
  CreateRoleDto,
  TrustDeviceDto,
  UpdateConsentDto,
  UpdatePreferencesDto,
} from './dto/identity.dto';
import { IdentityPlatformService } from './identity-platform.service';

@ApiTags('identity-platform')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller({ path: 'identity', version: '1' })
export class IdentityPlatformController {
  constructor(private readonly identity: IdentityPlatformService) {}
  @Get('preferences') preferences(@CurrentUser() user: AuthenticatedUser) { return this.identity.preferences(user.id); }
  @Put('preferences') updatePreferences(@CurrentUser() user: AuthenticatedUser, @Body() dto: UpdatePreferencesDto) { return this.identity.updatePreferences(user.id, dto); }
  @Post('consents') consent(@CurrentUser() user: AuthenticatedUser, @Body() dto: UpdateConsentDto) { return this.identity.consent(user.id, dto); }
  @Get('devices') devices(@CurrentUser() user: AuthenticatedUser) { return this.identity.devices(user.id); }
  @Post('devices/trust') trust(@CurrentUser() user: AuthenticatedUser, @Body() dto: TrustDeviceDto) { return this.identity.trustDevice(user.id, dto); }
  @Get('security') security(@CurrentUser() user: AuthenticatedUser) { return this.identity.securityOverview(user.id); }
  @Post('security/devices/block') @UseGuards(PermissionsGuard) @Permissions('users:manage')
  block(@CurrentUser() user: AuthenticatedUser, @Body() dto: BlockDeviceDto) { return this.identity.blockDevice(user.id, dto); }
  @Get('admin/users') @UseGuards(PermissionsGuard) @Permissions('users:read')
  users() { return this.identity.users(); }
  @Get('admin/roles') @UseGuards(PermissionsGuard) @Permissions('platform:manage')
  roles() { return this.identity.roles(); }
  @Post('admin/roles') @UseGuards(PermissionsGuard) @Permissions('platform:manage')
  createRole(@CurrentUser() user: AuthenticatedUser, @Body() dto: CreateRoleDto) { return this.identity.createRole(user.id, dto); }
  @Post('admin/roles/assign') @UseGuards(PermissionsGuard) @Permissions('platform:manage')
  assignRole(@CurrentUser() user: AuthenticatedUser, @Body() dto: AssignRoleDto) { return this.identity.assignRole(user.id, dto); }
  @Get('admin/permissions') @UseGuards(PermissionsGuard) @Permissions('platform:manage')
  permissions() { return this.identity.permissions(); }
  @Post('admin/permissions') @UseGuards(PermissionsGuard) @Permissions('platform:manage')
  createPermission(@CurrentUser() user: AuthenticatedUser, @Body() dto: CreatePermissionDto) { return this.identity.createPermission(user.id, dto); }
}
