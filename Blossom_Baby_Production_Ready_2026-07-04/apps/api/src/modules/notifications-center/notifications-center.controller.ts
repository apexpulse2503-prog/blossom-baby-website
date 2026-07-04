import { Controller, Get, Param, Patch, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { AuthenticatedUser } from '../../common/types/request-with-context';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { NotificationsCenterService } from './notifications-center.service';
@ApiTags('notifications-center') @ApiBearerAuth() @UseGuards(JwtAuthGuard)
@Controller({ path: 'notifications-center', version: '1' })
export class NotificationsCenterController {
  constructor(private readonly center: NotificationsCenterService) {}
  @Get() list(@CurrentUser() user: AuthenticatedUser, @Query('unreadOnly') unread?: string) { return this.center.list(user.id, unread === 'true'); }
  @Patch(':id/read') read(@Param('id') id: string, @CurrentUser() user: AuthenticatedUser) { return this.center.markRead(id, user.id); }
}
