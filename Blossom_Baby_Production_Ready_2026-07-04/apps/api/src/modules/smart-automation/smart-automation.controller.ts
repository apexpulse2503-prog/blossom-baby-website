import { Body, Controller, Get, Param, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import type { AuthenticatedUser } from '../../common/types/request-with-context';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../permissions/roles.guard';
import { CreateAutomationDto } from '../orchestration/dto/orchestration.dto';
import { SmartAutomationService } from './smart-automation.service';
@ApiTags('smart-automation') @ApiBearerAuth() @UseGuards(JwtAuthGuard)
@Controller({ path: 'automations', version: '1' })
export class SmartAutomationController {
  constructor(private readonly automation: SmartAutomationService) {}
  @Post() create(@CurrentUser() user: AuthenticatedUser, @Body() dto: CreateAutomationDto) { return this.automation.create(user.id, dto); }
  @Get() list(@Query('familyId') familyId?: string) { return this.automation.list(familyId); }
  @Post(':id/trigger') @UseGuards(RolesGuard) @Roles('administrator', 'super-administrator')
  trigger(@Param('id') id: string, @Body() input: Record<string, unknown>) { return this.automation.trigger(id, input); }
}
