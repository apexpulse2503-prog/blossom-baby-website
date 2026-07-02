import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Roles } from '../../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../permissions/roles.guard';
import { HealthcareNetworkService } from './healthcare-network.service';
@ApiTags('healthcare-network') @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard)
@Roles('healthcare', 'administrator', 'super-administrator')
@Controller({ path: 'healthcare/network', version: '1' })
export class HealthcareNetworkController {
  constructor(private readonly network: HealthcareNetworkService) {}
  @Get('overview') overview() { return this.network.overview(); }
}
