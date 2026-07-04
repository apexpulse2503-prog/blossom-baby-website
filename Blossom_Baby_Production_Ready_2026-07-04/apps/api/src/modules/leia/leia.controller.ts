import { Body, Controller, Get, Headers, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { Roles } from '../../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../permissions/roles.guard';
import {
  LeiaChatDto,
  LeiaFeedbackDto,
  PersonalizationDto,
  RecommendationOutcomeDto,
  RecommendationQueryDto,
  SearchQueryDto,
  LeiaContextQueryDto,
} from './dto/leia.dto';
import { LeiaService } from './leia.service';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { AuthenticatedUser } from '../../common/types/request-with-context';

@ApiTags('leia')
@Controller({ path: 'leia', version: '1' })
export class LeiaController {
  constructor(private readonly leia: LeiaService) {}

  @Post('chat')
  @Throttle({ default: { limit: 20, ttl: 60_000 } })
  chat(@Body() dto: LeiaChatDto) {
    return this.leia.chat(dto);
  }

  @Get('history')
  history(
    @Query('conversationId') conversationId: string,
    @Headers('x-session-id') sessionId?: string,
  ) {
    return this.leia.history(conversationId, sessionId);
  }

  @Get('recommendations')
  recommendations(@Query() query: RecommendationQueryDto) {
    return this.leia.recommend(query);
  }

  @Post('recommendations/outcomes')
  recommendationOutcome(@Body() dto: RecommendationOutcomeDto) {
    return this.leia.recommendationOutcome(dto);
  }

  @Post('feedback')
  feedback(@Body() dto: LeiaFeedbackDto) {
    return this.leia.feedback(dto);
  }

  @Get('search')
  search(@Query() query: SearchQueryDto) {
    return this.leia.search(query);
  }

  @Post('personalization')
  personalization(@Body() dto: PersonalizationDto) {
    return this.leia.personalization(dto);
  }

  @Get('analytics/insights')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('analytics-manager', 'administrator', 'super-administrator')
  insights(@Query('from') from?: string, @Query('to') to?: string) {
    return this.leia.insights(from, to);
  }

  @Get('context')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  context(@Query() query: LeiaContextQueryDto, @CurrentUser() user: AuthenticatedUser) {
    return this.leia.context(query, user.id);
  }
}
