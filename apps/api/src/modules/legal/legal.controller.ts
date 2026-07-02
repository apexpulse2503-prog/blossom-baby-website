import { Body, Controller, Get, Param, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { IsBoolean, IsObject, IsOptional, IsString, MaxLength } from 'class-validator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import type { AuthenticatedUser } from '../../common/types/request-with-context';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../permissions/roles.guard';
import { LegalService } from './legal.service';

class UpsertLegalDto { @IsString() @MaxLength(160) slug!: string; @IsString() @MaxLength(32) locale!: string; @IsString() @MaxLength(300) title!: string; @IsOptional() @IsString() description?: string; @IsObject() content!: Record<string, unknown>; @IsOptional() @IsObject() seo?: Record<string, unknown>; @IsOptional() @IsBoolean() publish?: boolean; }
@ApiTags('legal') @Controller({ path: 'legal', version: '1' })
export class LegalController {
  constructor(private readonly legal: LegalService) {}
  @Get(':slug') get(@Param('slug') slug: string, @Query('locale') locale = 'en') { return this.legal.published(slug, locale); }
  @Get(':slug/versions') @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles('administrator', 'super-administrator', 'admin', 'super_admin') versions(@Param('slug') slug: string, @Query('locale') locale?: string) { return this.legal.versions(slug, locale); }
  @Post() @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles('administrator', 'super-administrator', 'admin', 'super_admin') upsert(@Body() dto: UpsertLegalDto, @CurrentUser() user: AuthenticatedUser) { return this.legal.upsert(dto, user.id); }
}
