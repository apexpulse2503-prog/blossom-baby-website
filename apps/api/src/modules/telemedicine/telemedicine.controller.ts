import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Roles } from '../../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../permissions/roles.guard';
import { CreateHealthcareSessionDto } from '../ecosystem/dto/ecosystem.dto';
import { TelemedicineService } from './telemedicine.service';

@ApiTags('telemedicine')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('healthcare', 'administrator', 'super-administrator')
@Controller({ path: 'telemedicine', version: '1' })
export class TelemedicineController {
  constructor(private readonly telemedicine: TelemedicineService) {}
  @Post('appointments/:id/session')
  prepare(@Param('id') id: string, @Body() dto: CreateHealthcareSessionDto) {
    return this.telemedicine.prepare(id, dto);
  }
  @Get('admin') dashboard() { return this.telemedicine.dashboard(); }
}
