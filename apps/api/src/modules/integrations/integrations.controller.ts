import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { AuthenticatedUser } from '../../common/types/request-with-context';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateIntegrationDto } from '../orchestration/dto/orchestration.dto';
import { IntegrationsService } from './integrations.service';
@ApiTags('integrations') @Controller({ path: 'integrations', version: '1' })
export class IntegrationsController {
  constructor(private readonly integrations: IntegrationsService) {}
  @Get('providers') providers() { return this.integrations.providers(); }
  @Get() @ApiBearerAuth() @UseGuards(JwtAuthGuard)
  list(@CurrentUser() user: AuthenticatedUser) { return this.integrations.list(user.id); }
  @Post() @ApiBearerAuth() @UseGuards(JwtAuthGuard)
  create(@CurrentUser() user: AuthenticatedUser, @Body() dto: CreateIntegrationDto) { return this.integrations.create(user.id, dto); }
  @Post(':id/sync') @ApiBearerAuth() @UseGuards(JwtAuthGuard)
  sync(@Param('id') id: string) { return this.integrations.sync(id); }
}
