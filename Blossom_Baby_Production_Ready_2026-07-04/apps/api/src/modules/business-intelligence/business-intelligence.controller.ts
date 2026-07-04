import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import type { AuthenticatedUser } from '../../common/types/request-with-context';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../permissions/roles.guard';
import { BusinessIntelligenceService } from './business-intelligence.service';
import { CreateReportDto, DashboardQueryDto } from './dto/dashboard-query.dto';

const analyticsRoles = ['analytics-manager', 'administrator', 'super-administrator', 'marketing-manager'];

@ApiTags('business-intelligence')
@ApiBearerAuth()
@Controller({ path: 'analytics', version: '1' })
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(...analyticsRoles)
export class BusinessIntelligenceController {
  constructor(private readonly bi: BusinessIntelligenceService) {}
  @Get('dashboard') dashboard(@Query() query: DashboardQueryDto) { return this.bi.analytics(query); }
  @Get('business') business(@Query() query: DashboardQueryDto) { return this.bi.business(query); }
  @Get('funnels') funnels(@Query() query: DashboardQueryDto) { return this.bi.funnels(query); }
  @Post('reports') report(@Body() dto: CreateReportDto, @CurrentUser() user: AuthenticatedUser) {
    return this.bi.createReport(dto, user.id);
  }
}
