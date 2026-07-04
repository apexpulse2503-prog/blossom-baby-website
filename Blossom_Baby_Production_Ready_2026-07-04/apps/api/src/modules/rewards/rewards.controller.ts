import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import type { AuthenticatedUser } from '../../common/types/request-with-context';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../permissions/roles.guard';
import { RewardPointsDto } from '../orchestration/dto/orchestration.dto';
import { RewardsService } from './rewards.service';
@ApiTags('rewards') @ApiBearerAuth() @UseGuards(JwtAuthGuard)
@Controller({ path: 'rewards', version: '1' })
export class RewardsController {
  constructor(private readonly rewards: RewardsService) {}
  @Get() account(@CurrentUser() user: AuthenticatedUser) { return this.rewards.account(user.id); }
  @Post('admin/points') @UseGuards(RolesGuard) @Roles('administrator', 'super-administrator', 'marketing-manager')
  add(@Body() dto: RewardPointsDto) { return this.rewards.add(dto); }
}
