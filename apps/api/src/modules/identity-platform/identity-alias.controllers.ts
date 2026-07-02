import { Body, Controller, Get, Post, Put, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Permissions } from '../../common/decorators/permissions.decorator';
import type { AuthenticatedUser } from '../../common/types/request-with-context';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PermissionsGuard } from '../permissions/permissions.guard';
import { CreatePermissionDto, CreateRoleDto, TrustDeviceDto, UpdatePreferencesDto } from './dto/identity.dto';
import { IdentityPlatformService } from './identity-platform.service';

@ApiTags('preferences') @ApiBearerAuth() @UseGuards(JwtAuthGuard)
@Controller({ path: 'preferences', version: '1' })
export class PreferencesController {
  constructor(private readonly identity: IdentityPlatformService) {}
  @Get() get(@CurrentUser() user: AuthenticatedUser) { return this.identity.preferences(user.id); }
  @Put() update(@CurrentUser() user: AuthenticatedUser, @Body() dto: UpdatePreferencesDto) { return this.identity.updatePreferences(user.id, dto); }
}

@ApiTags('security') @ApiBearerAuth() @UseGuards(JwtAuthGuard)
@Controller({ path: 'security', version: '1' })
export class SecurityManagementController {
  constructor(private readonly identity: IdentityPlatformService) {}
  @Get() overview(@CurrentUser() user: AuthenticatedUser) { return this.identity.securityOverview(user.id); }
  @Post('trusted-devices') trust(@CurrentUser() user: AuthenticatedUser, @Body() dto: TrustDeviceDto) { return this.identity.trustDevice(user.id, dto); }
}

@ApiTags('roles') @ApiBearerAuth() @UseGuards(JwtAuthGuard, PermissionsGuard)
@Permissions('platform:manage')
@Controller({ path: 'roles', version: '1' })
export class RolesManagementController {
  constructor(private readonly identity: IdentityPlatformService) {}
  @Get() list() { return this.identity.roles(); }
  @Post() create(@CurrentUser() user: AuthenticatedUser, @Body() dto: CreateRoleDto) { return this.identity.createRole(user.id, dto); }
}

@ApiTags('permissions') @ApiBearerAuth() @UseGuards(JwtAuthGuard, PermissionsGuard)
@Permissions('platform:manage')
@Controller({ path: 'permissions', version: '1' })
export class PermissionsManagementController {
  constructor(private readonly identity: IdentityPlatformService) {}
  @Get() list() { return this.identity.permissions(); }
  @Post() create(@CurrentUser() user: AuthenticatedUser, @Body() dto: CreatePermissionDto) { return this.identity.createPermission(user.id, dto); }
}
