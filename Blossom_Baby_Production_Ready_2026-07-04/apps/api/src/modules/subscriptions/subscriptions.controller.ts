import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import type { AuthenticatedUser } from '../../common/types/request-with-context';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../permissions/roles.guard';
import { CreatePlanDto, StartSubscriptionDto } from '../ecosystem/dto/ecosystem.dto';
import { SubscriptionsService } from './subscriptions.service';

@ApiTags('subscriptions')
@Controller({ path: 'subscriptions', version: '1' })
export class SubscriptionsController {
  constructor(private readonly subscriptions: SubscriptionsService) {}
  @Get('plans') plans() { return this.subscriptions.plans(); }
  @Get('mine') @ApiBearerAuth() @UseGuards(JwtAuthGuard)
  mine(@CurrentUser() user: AuthenticatedUser) { return this.subscriptions.mine(user.id); }
  @Post() @ApiBearerAuth() @UseGuards(JwtAuthGuard)
  start(@CurrentUser() user: AuthenticatedUser, @Body() dto: StartSubscriptionDto) {
    return this.subscriptions.start(user.id, dto);
  }
  @Post('admin/plans') @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('administrator', 'super-administrator')
  plan(@Body() dto: CreatePlanDto) { return this.subscriptions.createPlan(dto); }
  @Get('admin/dashboard') @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('administrator', 'super-administrator')
  dashboard() { return this.subscriptions.adminDashboard(); }
}
