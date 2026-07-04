import { Body, Controller, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { AuthenticatedUser } from '../../common/types/request-with-context';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../permissions/roles.guard';
import { AdvertisingService } from './advertising.service';
import {
  AdsQueryDto,
  CreateCampaignDto,
  CreateCreativeDto,
  CreatePlacementDto,
  UpdateCampaignDto,
} from './dto/advertising.dto';

const adRoles = ['ad-manager', 'marketing-manager', 'administrator', 'super-administrator'];

@ApiTags('advertising')
@Controller({ path: 'ads', version: '1' })
export class AdvertisingController {
  constructor(private readonly advertising: AdvertisingService) {}

  @Get()
  publicAds(@Query() query: AdsQueryDto) {
    return this.advertising.publicAds(query);
  }

  @Get('advertiser/dashboard')
  @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('advertiser', ...adRoles)
  advertiserDashboard(@CurrentUser() user: AuthenticatedUser) {
    return this.advertising.advertiserDashboard(user.email);
  }

  @Get('admin/advertisers')
  @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...adRoles)
  advertisers() {
    return this.advertising.advertisers();
  }

  @Get('admin/campaigns')
  @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...adRoles)
  campaigns() {
    return this.advertising.campaigns();
  }

  @Get('admin/campaigns/:id')
  @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...adRoles)
  campaign(@Param('id') id: string) {
    return this.advertising.campaign(id);
  }

  @Post('admin/campaigns')
  @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...adRoles)
  createCampaign(@Body() dto: CreateCampaignDto) {
    return this.advertising.createCampaign(dto);
  }

  @Patch('admin/campaigns/:id')
  @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...adRoles)
  updateCampaign(@Param('id') id: string, @Body() dto: UpdateCampaignDto) {
    return this.advertising.updateCampaign(id, dto);
  }

  @Get('admin/placements')
  @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...adRoles)
  placements() {
    return this.advertising.placements();
  }

  @Post('admin/placements')
  @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...adRoles)
  createPlacement(@Body() dto: CreatePlacementDto) {
    return this.advertising.createPlacement(dto);
  }

  @Post('admin/creatives')
  @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...adRoles)
  createCreative(@Body() dto: CreateCreativeDto) {
    return this.advertising.createCreative(dto);
  }
}
