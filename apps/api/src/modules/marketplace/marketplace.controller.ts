import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Roles } from '../../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../permissions/roles.guard';
import {
  CreateMarketplaceCategoryDto,
  CreateMarketplaceListingDto,
  PageQueryDto,
} from '../ecosystem/dto/ecosystem.dto';
import { MarketplaceService } from './marketplace.service';

const marketplaceRoles = ['administrator', 'super-administrator', 'marketing-manager'];

@ApiTags('marketplace')
@Controller({ path: 'marketplace', version: '1' })
export class MarketplaceController {
  constructor(private readonly marketplace: MarketplaceService) {}
  @Get('listings') listings(@Query() query: PageQueryDto) { return this.marketplace.listings(query); }
  @Get('categories') categories() { return this.marketplace.categories(); }
  @Post('admin/categories') @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...marketplaceRoles)
  category(@Body() dto: CreateMarketplaceCategoryDto) { return this.marketplace.createCategory(dto); }
  @Post('admin/listings') @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...marketplaceRoles)
  listing(@Body() dto: CreateMarketplaceListingDto) { return this.marketplace.createListing(dto); }
  @Get('admin/dashboard') @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...marketplaceRoles)
  dashboard() { return this.marketplace.adminDashboard(); }
}
