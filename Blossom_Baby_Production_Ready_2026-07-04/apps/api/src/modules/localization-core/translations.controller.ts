import { Body, Controller, Get, Param, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Permissions } from '../../common/decorators/permissions.decorator';
import type { AuthenticatedUser } from '../../common/types/request-with-context';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PermissionsGuard } from '../permissions/permissions.guard';
import { UpsertTranslationDto } from './dto/localization.dto';
import { LocalizationCoreService } from './localization-core.service';
@ApiTags('translations') @Controller({ path: 'translations', version: '1' })
export class TranslationsController {
  constructor(private readonly localization: LocalizationCoreService) {}
  @Get(':locale') list(@Param('locale') locale: string, @Query('namespace') namespace?: string) {
    return this.localization.translations(locale, namespace);
  }
  @Post() @ApiBearerAuth() @UseGuards(JwtAuthGuard, PermissionsGuard) @Permissions('content:update')
  upsert(@CurrentUser() user: AuthenticatedUser, @Body() dto: UpsertTranslationDto) {
    return this.localization.upsertTranslation(user.id, dto);
  }
}
