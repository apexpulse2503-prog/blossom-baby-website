import { Body, Controller, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { IncidentSeverity, IncidentStatus } from '@prisma/client';
import { IsEnum, IsOptional, IsString, MaxLength } from 'class-validator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import type { AuthenticatedUser } from '../../common/types/request-with-context';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../permissions/roles.guard';
import { OperationsService } from './operations.service';

class CreateIncidentDto { @IsString() @MaxLength(300) title!: string; @IsEnum(IncidentSeverity) severity!: IncidentSeverity; @IsOptional() @IsString() description?: string; @IsOptional() @IsString() service?: string; @IsOptional() @IsString() environment?: string; }
class UpdateIncidentDto { @IsEnum(IncidentStatus) status!: IncidentStatus; @IsOptional() @IsString() note?: string; }

@ApiTags('operations') @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles('administrator', 'super-administrator', 'admin', 'super_admin')
@Controller({ path: 'admin/operations', version: '1' })
export class OperationsController {
  constructor(private readonly operations: OperationsService) {}
  @Get('status') status() { return this.operations.status(); }
  @Get('services') services() { return this.operations.status(); }
  @Get('queues') queues() { return this.operations.status(); }
  @Get('incidents') incidents(@Query('status') status?: IncidentStatus) { return this.operations.incidents(status); }
  @Post('incidents') create(@Body() dto: CreateIncidentDto, @CurrentUser() user: AuthenticatedUser) { return this.operations.createIncident(dto, user.id); }
  @Patch('incidents/:id') update(@Param('id') id: string, @Body() dto: UpdateIncidentDto, @CurrentUser() user: AuthenticatedUser) { return this.operations.updateIncident(id, dto, user.id); }
  @Post('maintenance/schedule') schedule() { return this.operations.scheduleMaintenance(); }
  @Get('retention/preview') retention(@Query('days') days?: string) { return this.operations.retentionPreview(Number(days ?? 90)); }
}
