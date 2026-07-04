import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import type { AuthenticatedUser } from '../../common/types/request-with-context';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../permissions/roles.guard';
import { CreateAppointmentDto } from '../ecosystem/dto/ecosystem.dto';
import { AppointmentsService } from './appointments.service';

@ApiTags('appointments')
@ApiBearerAuth()
@Controller({ path: 'appointments', version: '1' })
export class AppointmentsController {
  constructor(private readonly appointments: AppointmentsService) {}
  @Get() @UseGuards(JwtAuthGuard)
  mine(@CurrentUser() user: AuthenticatedUser) { return this.appointments.mine(user.id); }
  @Post() @UseGuards(JwtAuthGuard)
  create(@CurrentUser() user: AuthenticatedUser, @Body() dto: CreateAppointmentDto) {
    return this.appointments.create(user.id, dto);
  }
  @Get('admin') @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('healthcare', 'administrator', 'super-administrator')
  admin() { return this.appointments.admin(); }
}
