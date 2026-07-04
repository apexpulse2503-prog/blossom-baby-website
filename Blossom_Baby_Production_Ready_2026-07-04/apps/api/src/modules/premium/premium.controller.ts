import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { AuthenticatedUser } from '../../common/types/request-with-context';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PremiumService } from './premium.service';

@ApiTags('premium')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller({ path: 'premium', version: '1' })
export class PremiumController {
  constructor(private readonly premium: PremiumService) {}
  @Get('access') access(@CurrentUser() user: AuthenticatedUser) { return this.premium.access(user.id); }
}
