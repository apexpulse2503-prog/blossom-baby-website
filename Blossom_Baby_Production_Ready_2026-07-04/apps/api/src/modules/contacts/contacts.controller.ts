import { Body, Controller, Get, Put, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { IsObject } from 'class-validator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import type { AuthenticatedUser } from '../../common/types/request-with-context';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../permissions/roles.guard';
import { SettingsService } from '../settings/settings.service';

class UpdateContactsDto { @IsObject() value!: Record<string, unknown>; }

@ApiTags('contacts')
@Controller({ path: 'contacts', version: '1' })
export class ContactsController {
  constructor(private readonly settings: SettingsService) {}
  @Get() publicContacts() { return this.settings.publicSettings().then((items) => items.filter((item) => item.category === 'contacts')); }
  @Put()
  @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles('administrator', 'super-administrator', 'admin', 'super_admin')
  update(@Body() dto: UpdateContactsDto, @CurrentUser() user: AuthenticatedUser) {
    return this.settings.update('contacts.global', { value: dto.value, category: 'contacts', isPublic: true, isSensitive: false, environment: 'all' }, user.id);
  }
}
