import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { AuthenticatedUser } from '../../common/types/request-with-context';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { EcosystemRecommendationQueryDto } from '../ecosystem/dto/ecosystem.dto';
import { EcosystemRecommendationsService } from './ecosystem-recommendations.service';

@ApiTags('recommendations')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller({ path: 'recommendations', version: '1' })
export class RecommendationsController {
  constructor(private readonly recommendations: EcosystemRecommendationsService) {}
  @Get('ecosystem')
  generate(@CurrentUser() user: AuthenticatedUser, @Query() query: EcosystemRecommendationQueryDto) {
    return this.recommendations.generate(user.id, query);
  }
}
