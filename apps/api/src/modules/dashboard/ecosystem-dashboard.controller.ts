import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Roles } from '../../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../permissions/roles.guard';
import { EcosystemDashboardService } from './ecosystem-dashboard.service';

@ApiTags('ecosystem-admin')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('administrator', 'super-administrator')
@Controller({ path: 'admin/ecosystem', version: '1' })
export class EcosystemDashboardController {
  constructor(private readonly dashboard: EcosystemDashboardService) {}
  @Get() overview() { return this.dashboard.overview(); }
}
