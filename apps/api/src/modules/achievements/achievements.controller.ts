import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import type { AuthenticatedUser } from '../../common/types/request-with-context';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../permissions/roles.guard';
import { CreateAchievementDto } from '../ecosystem/dto/ecosystem.dto';
import { AchievementsService } from './achievements.service';

@ApiTags('achievements')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller({ path: 'achievements', version: '1' })
export class AchievementsController {
  constructor(private readonly achievements: AchievementsService) {}
  @Get() mine(@CurrentUser() user: AuthenticatedUser) { return this.achievements.mine(user.id); }
  @Post('admin') @UseGuards(RolesGuard) @Roles('administrator', 'super-administrator')
  create(@Body() dto: CreateAchievementDto) { return this.achievements.create(dto); }
}
