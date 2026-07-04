import { Controller, Get, Header, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Roles } from '../../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../permissions/roles.guard';
import { MonitoringService } from './monitoring.service';

@ApiTags('monitoring')
@Controller('infrastructure')
export class MonitoringController {
  constructor(private readonly monitoring: MonitoringService) {}
  @Get('health') health() { return this.monitoring.health(); }
  @Get('metrics')
  @Header('Content-Type', 'text/plain; version=0.0.4')
  async metrics() {
    const health = await this.monitoring.health();
    const ok = health.status === 'ok' ? 1 : 0;
    return [
      '# HELP blossom_api_up Blossom Baby API dependency health.',
      '# TYPE blossom_api_up gauge',
      `blossom_api_up ${ok}`,
      '# HELP blossom_api_uptime_seconds Process uptime.',
      '# TYPE blossom_api_uptime_seconds gauge',
      `blossom_api_uptime_seconds ${health.uptimeSeconds}`,
    ].join('\n');
  }
  @Get('status')
  @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles('admin', 'super_admin', 'administrator', 'super-administrator')
  status() { return this.monitoring.health(); }
}
