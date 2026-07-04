import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { AuthenticatedUser } from '../../common/types/request-with-context';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateThreadDto, SendMessageDto } from '../ecosystem/dto/ecosystem.dto';
import { MessagingService } from './messaging.service';

@ApiTags('messaging')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller({ path: 'messages', version: '1' })
export class MessagingController {
  constructor(private readonly messaging: MessagingService) {}
  @Get('threads') threads(@CurrentUser() user: AuthenticatedUser) {
    return this.messaging.threads(user.id);
  }
  @Post('threads') create(@CurrentUser() user: AuthenticatedUser, @Body() dto: CreateThreadDto) {
    return this.messaging.create(user.id, dto);
  }
  @Post('threads/:id') send(@Param('id') id: string, @CurrentUser() user: AuthenticatedUser, @Body() dto: SendMessageDto) {
    return this.messaging.send(id, user.id, dto);
  }
}
