import { Body, Controller, Get, Param, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Permissions } from '../../common/decorators/permissions.decorator';
import type { AuthenticatedUser } from '../../common/types/request-with-context';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PermissionsGuard } from '../permissions/permissions.guard';
import { UpsertLocalizedContentDto, UpsertTranslationDto } from './dto/localization.dto';
import { LocalizationCoreService } from './localization-core.service';

@ApiTags('localization-core')
@Controller({ path: 'locales', version: '1' })
export class LocalizationCoreController {
  constructor(private readonly localization: LocalizationCoreService) {}
  @Get() catalog() { return this.localization.catalog(); }
  @Get('translations/:locale') translations(@Param('locale') locale: string, @Query('namespace') namespace?: string) {
    return this.localization.translations(locale, namespace);
  }
  @Post('admin/translations') @ApiBearerAuth() @UseGuards(JwtAuthGuard, PermissionsGuard) @Permissions('content:update')
  upsert(@CurrentUser() user: AuthenticatedUser, @Body() dto: UpsertTranslationDto) {
    return this.localization.upsertTranslation(user.id, dto);
  }
  @Post('admin/translations/:namespace/:locale/publish') @ApiBearerAuth() @UseGuards(JwtAuthGuard, PermissionsGuard) @Permissions('content:publish')
  publish(@CurrentUser() user: AuthenticatedUser, @Param('namespace') namespace: string, @Param('locale') locale: string) {
    return this.localization.publishNamespace(user.id, namespace, locale);
  }
  @Post('admin/content') @ApiBearerAuth() @UseGuards(JwtAuthGuard, PermissionsGuard) @Permissions('content:update')
  content(@CurrentUser() user: AuthenticatedUser, @Body() dto: UpsertLocalizedContentDto) {
    return this.localization.upsertContent(user.id, dto);
  }
}
