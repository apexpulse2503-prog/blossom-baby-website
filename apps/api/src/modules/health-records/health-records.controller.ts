import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { AuthenticatedUser } from '../../common/types/request-with-context';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateHealthRecordDto } from '../orchestration/dto/orchestration.dto';
import { HealthRecordsService } from './health-records.service';
@ApiTags('health-records') @ApiBearerAuth() @UseGuards(JwtAuthGuard)
@Controller({ path: 'health-records', version: '1' })
export class HealthRecordsController {
  constructor(private readonly records: HealthRecordsService) {}
  @Post() create(@CurrentUser() user: AuthenticatedUser, @Body() dto: CreateHealthRecordDto) { return this.records.create(user.id, dto); }
  @Get('family/:familyId') list(@Param('familyId') id: string, @CurrentUser() user: AuthenticatedUser) { return this.records.list(id, user.id); }
}
