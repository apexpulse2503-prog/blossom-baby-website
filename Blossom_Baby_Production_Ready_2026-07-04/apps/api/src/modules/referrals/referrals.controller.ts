import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { AuthenticatedUser } from '../../common/types/request-with-context';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateHealthcareReferralDto } from '../orchestration/dto/orchestration.dto';
import { ReferralsService } from './referrals.service';
@ApiTags('healthcare-referrals') @ApiBearerAuth() @UseGuards(JwtAuthGuard)
@Controller({ path: 'healthcare/referrals', version: '1' })
export class ReferralsController {
  constructor(private readonly referrals: ReferralsService) {}
  @Post() create(@CurrentUser() user: AuthenticatedUser, @Body() dto: CreateHealthcareReferralDto) { return this.referrals.create(user.id, dto); }
  @Get() mine(@CurrentUser() user: AuthenticatedUser) { return this.referrals.mine(user.id); }
}
