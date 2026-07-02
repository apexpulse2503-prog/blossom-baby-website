import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { AuthenticatedUser } from '../../common/types/request-with-context';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { FamilyHubService } from './family-hub.service';

@ApiTags('family-hub')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller({ path: 'family-hub', version: '1' })
export class FamilyHubController {
  constructor(private readonly hub: FamilyHubService) {}
  @Get(':familyId') dashboard(@Param('familyId') familyId: string, @CurrentUser() user: AuthenticatedUser) {
    return this.hub.dashboard(familyId, user.id);
  }
}
