import { Controller, Get, Param, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { AuthenticatedUser } from '../../common/types/request-with-context';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CursorQueryDto } from '../orchestration/dto/orchestration.dto';
import { TimelineService } from './timeline.service';
@ApiTags('timeline') @ApiBearerAuth() @UseGuards(JwtAuthGuard)
@Controller({ path: 'timeline', version: '1' })
export class TimelineController {
  constructor(private readonly timeline: TimelineService) {}
  @Get(':familyId') unified(@Param('familyId') id: string, @CurrentUser() user: AuthenticatedUser, @Query() query: CursorQueryDto) {
    return this.timeline.unified(id, user.id, query);
  }
}
