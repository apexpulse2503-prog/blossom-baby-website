import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import type { AuthenticatedUser } from '../../common/types/request-with-context';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../permissions/roles.guard';
import { CreateReferralDto, InviteReferralDto } from '../ecosystem/dto/ecosystem.dto';
import { ReferralService } from './referral.service';

@ApiTags('referrals')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller({ path: 'referrals', version: '1' })
export class ReferralController {
  constructor(private readonly referrals: ReferralService) {}
  @Get() mine(@CurrentUser() user: AuthenticatedUser) { return this.referrals.mine(user.id); }
  @Post() create(@CurrentUser() user: AuthenticatedUser, @Body() dto: CreateReferralDto) {
    return this.referrals.create(user.id, dto);
  }
  @Post(':id/invitations') invite(@Param('id') id: string, @Body() dto: InviteReferralDto) {
    return this.referrals.invite(id, dto);
  }
  @Get('admin/dashboard') @UseGuards(RolesGuard)
  @Roles('marketing-manager', 'administrator', 'super-administrator')
  dashboard() { return this.referrals.dashboard(); }
}
