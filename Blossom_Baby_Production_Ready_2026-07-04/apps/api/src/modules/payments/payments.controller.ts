import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import type { AuthenticatedUser } from '../../common/types/request-with-context';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../permissions/roles.guard';
import { CreatePaymentDto } from '../ecosystem/dto/ecosystem.dto';
import { PaymentsService } from './payments.service';

@ApiTags('payments')
@Controller({ path: 'payments', version: '1' })
export class PaymentsController {
  constructor(private readonly payments: PaymentsService) {}
  @Get('providers') providers() { return this.payments.providers(); }
  @Get('mine') @ApiBearerAuth() @UseGuards(JwtAuthGuard)
  mine(@CurrentUser() user: AuthenticatedUser) { return this.payments.mine(user.id); }
  @Post('intents') @ApiBearerAuth() @UseGuards(JwtAuthGuard)
  create(@CurrentUser() user: AuthenticatedUser, @Body() dto: CreatePaymentDto) {
    return this.payments.create(user.id, dto);
  }
  @Get('admin/dashboard') @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('administrator', 'super-administrator')
  dashboard() { return this.payments.dashboard(); }
}
