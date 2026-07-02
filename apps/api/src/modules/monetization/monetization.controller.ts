import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import type { AuthenticatedUser } from '../../common/types/request-with-context';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../permissions/roles.guard';
import { MonetizationService } from './monetization.service';
import { BatchTrackAdEventDto, CreateAdvertiserCompanyDto, CreateAdSlotDto, CreateAIRecommendationDto, CreateCampaignGroupDto, CreateInvoiceDto, CreateOfferDto, CreatePaymentSessionDto, CreatePricingPlanDto, CreatePromotionDto, CreateRefundDto, ReviewCampaignDto, TrackAdEventDto, UpdateAdvertiserCompanyDto } from './dto/monetization.dto';
import { CreateCampaignDto, UpdateCampaignDto } from '../advertising/dto/advertising.dto';

const commercialRoles = ['advertiser', 'ad-manager', 'marketing-manager', 'administrator', 'super-administrator'];
const adminRoles = ['administrator', 'super-administrator'];

@ApiTags('monetization')
@Controller({ path: '', version: '1' })
export class MonetizationController {
  constructor(private readonly monetization: MonetizationService) {}

  @Get('advertisers') @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...commercialRoles) advertisers() { return this.monetization.advertiserCompanies(); }
  @Post('advertisers') @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...commercialRoles) createAdvertiser(@Body() dto: CreateAdvertiserCompanyDto) { return this.monetization.createAdvertiserCompany(dto); }
  @Get('advertisers/:id') @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...commercialRoles) advertiser(@Param('id') id: string) { return this.monetization.advertiserCompany(id); }
  @Patch('advertisers/:id') @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...commercialRoles) updateAdvertiser(@Param('id') id: string, @Body() dto: UpdateAdvertiserCompanyDto) { return this.monetization.updateAdvertiserCompany(id, dto); }
  @Delete('advertisers/:id') @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...adminRoles) suspendAdvertiser(@Param('id') id: string) { return this.monetization.suspendAdvertiserCompany(id); }
  @Get('campaigns') @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...commercialRoles) campaigns(@Query('advertiserId') advertiserId?: string) { return this.monetization.campaigns(advertiserId); }
  @Post('campaigns') @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...commercialRoles) createCampaign(@Body() dto: CreateCampaignDto) { return this.monetization.createCampaign(dto); }
  @Get('campaigns/:id') @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...commercialRoles) campaign(@Param('id') id: string) { return this.monetization.campaign(id); }
  @Patch('campaigns/:id') @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...commercialRoles) updateCampaign(@Param('id') id: string, @Body() dto: UpdateCampaignDto) { return this.monetization.updateCampaign(id, dto); }
  @Delete('campaigns/:id') @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...commercialRoles) archiveCampaign(@Param('id') id: string) { return this.monetization.archiveCampaign(id); }
  @Get('campaign-groups') @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...commercialRoles) groups(@Query('advertiserId') advertiserId?: string) { return this.monetization.campaignGroups(advertiserId); }
  @Post('campaign-groups') @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...commercialRoles) createGroup(@Body() dto: CreateCampaignGroupDto) { return this.monetization.createCampaignGroup(dto); }
  @Get('ad-slots') adSlots() { return this.monetization.adSlots(); }
  @Get('ads/slot/:id') serveSlot(@Param('id') id: string, @Query('country') country?: string, @Query('language') language?: string, @Query('device') device?: string) { return this.monetization.serveSlot(id, { country, language, device }); }
  @Post('ad-slots') @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...adminRoles) createSlot(@Body() dto: CreateAdSlotDto) { return this.monetization.createAdSlot(dto); }
  @Get('ad-placements') adPlacements() { return this.monetization.adSlots(); }
  @Post('analytics/events/:type') track(@Param('type') type: 'impression' | 'click' | 'view' | 'conversion', @Body() dto: TrackAdEventDto) { return this.monetization.recordEvents(type, [dto]); }
  @Post('analytics/events/:type/batch') trackBatch(@Param('type') type: 'impression' | 'click' | 'view' | 'conversion', @Body() dto: BatchTrackAdEventDto) { return this.monetization.recordEvents(type, dto.events); }
  @Get('analytics') @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...commercialRoles) analytics(@Query('campaignId') campaignId?: string) { return this.monetization.analytics(campaignId); }
  @Get('analytics/campaign/:id') @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...commercialRoles) campaignAnalytics(@Param('id') id: string) { return this.monetization.analytics(id); }
  @Get('analytics/advertiser/:id') @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...commercialRoles) advertiserAnalytics(@Param('id') id: string) { return this.monetization.advertiserAnalytics(id); }
  @Get('pricing') pricing() { return this.monetization.pricingPlans(); }
  @Post('pricing') @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...adminRoles) createPricing(@Body() dto: CreatePricingPlanDto) { return this.monetization.createPricingPlan(dto); }
  @Get('billing') @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...commercialRoles) billing(@Query('userId') userId?: string) { return this.monetization.invoices(userId); }
  @Post('billing/invoices') @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...commercialRoles) createInvoice(@Body() dto: CreateInvoiceDto) { return this.monetization.createInvoice(dto); }
  @Get('invoices') @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...commercialRoles) invoices(@Query('userId') userId?: string) { return this.monetization.invoices(userId); }
  @Post('payments/sessions') @ApiBearerAuth() @UseGuards(JwtAuthGuard) createPaymentSession(@Body() dto: CreatePaymentSessionDto) { return this.monetization.createPaymentSession(dto); }
  @Post('payments/webhooks/:provider') paymentWebhook(@Param('provider') provider: string, @Body() payload: Record<string, unknown>) { return this.monetization.recordWebhook(provider, payload); }
  @Post('refunds') @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...commercialRoles) refund(@Body() dto: CreateRefundDto) { return this.monetization.createRefund(dto); }
  @Get('subscriptions/offers') offers() { return this.monetization.offers(); }
  @Post('subscriptions/offers') @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...adminRoles) createOffer(@Body() dto: CreateOfferDto) { return this.monetization.createOffer(dto); }
  @Get('promotions') @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...commercialRoles) promotions() { return this.monetization.promotions(); }
  @Post('promotions') @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...adminRoles) createPromotion(@Body() dto: CreatePromotionDto) { return this.monetization.createPromotion(dto); }
  @Get('moderation') @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...adminRoles) moderation() { return this.monetization.moderationQueue(); }
  @Get('admin/ads/dashboard') @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...adminRoles) dashboard() { return this.monetization.adminDashboard(); }
  @Post('admin/ads/lifecycle') @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...adminRoles) lifecycle() { return this.monetization.runCampaignLifecycle(); }
  @Post('moderation/campaigns/:campaignId') @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...adminRoles) reviewCampaign(@Param('campaignId') campaignId: string, @CurrentUser() user: AuthenticatedUser, @Body() dto: ReviewCampaignDto) { return this.monetization.reviewCampaign(campaignId, user.id, dto); }
  @Get('ai-advertising/recommendations') @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...commercialRoles) recommendations() { return this.monetization.recommendations(); }
  @Post('ai-advertising/recommendations') @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...adminRoles) createRecommendation(@Body() dto: CreateAIRecommendationDto) { return this.monetization.createRecommendation(dto); }
}
