import { Body, Controller, Get, Param, Put, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import type { AuthenticatedUser } from '../../common/types/request-with-context';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../permissions/roles.guard';
import { UpdateSettingDto } from './dto/update-setting.dto';
import { SettingsService } from './settings.service';

@ApiTags('settings')
@Controller({ path: 'settings', version: '1' })
export class SettingsController {
  constructor(private readonly settings: SettingsService) {}
  @Get('public')
  publicSettings() { return this.settings.publicSettings(); }
  @Get('regions')
  regions() { return this.settings.regions(); }
  @Get()
  @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles('admin', 'super_admin', 'administrator', 'super-administrator')
  list() { return this.settings.list(); }
  @Put(':key')
  @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles('admin', 'super_admin', 'administrator', 'super-administrator')
  update(@Param('key') key: string, @Body() dto: UpdateSettingDto, @CurrentUser() user: AuthenticatedUser) {
    return this.settings.update(key, dto, user.id);
  }
}
