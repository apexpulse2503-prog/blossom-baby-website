import { Body, Controller, Get, Param, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { AuthenticatedUser } from '../../common/types/request-with-context';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateCalendarEventDto } from '../orchestration/dto/orchestration.dto';
import { CalendarService } from './calendar.service';
@ApiTags('family-calendar') @ApiBearerAuth() @UseGuards(JwtAuthGuard)
@Controller({ path: 'calendar', version: '1' })
export class CalendarController {
  constructor(private readonly calendar: CalendarService) {}
  @Post() create(@CurrentUser() user: AuthenticatedUser, @Body() dto: CreateCalendarEventDto) { return this.calendar.create(user.id, dto); }
  @Get('family/:familyId') list(@Param('familyId') id: string, @CurrentUser() user: AuthenticatedUser, @Query('from') from?: string, @Query('to') to?: string) { return this.calendar.list(id, user.id, from, to); }
}
