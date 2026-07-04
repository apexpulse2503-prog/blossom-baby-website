import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import type { AuthenticatedUser } from '../../common/types/request-with-context';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../permissions/roles.guard';
import { CreateWebhookDto, PublishDomainEventDto } from './dto/orchestration.dto';
import { OrchestrationService } from './orchestration.service';
@ApiTags('orchestration') @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard)
@Roles('administrator', 'super-administrator')
@Controller({ path: 'orchestration', version: '1' })
export class OrchestrationController {
  constructor(private readonly orchestration: OrchestrationService) {}
  @Post('events') publish(@Body() dto: PublishDomainEventDto) { return this.orchestration.publish(dto); }
  @Get('events') events() { return this.orchestration.events(); }
  @Post('webhooks') webhook(@CurrentUser() user: AuthenticatedUser, @Body() dto: CreateWebhookDto) { return this.orchestration.createWebhook(user.id, dto); }
  @Get('status') status() { return this.orchestration.status(); }
}
