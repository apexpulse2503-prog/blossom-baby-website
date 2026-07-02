import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { IsIn } from 'class-validator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import type { AuthenticatedUser } from '../../common/types/request-with-context';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../permissions/roles.guard';
import { BackupsService } from './backups.service';

class RequestBackupDto {
  @IsIn(['database', 'configuration', 'media', 'content', 'leads', 'translations', 'settings'])
  type!: 'database' | 'configuration' | 'media' | 'content' | 'leads' | 'translations' | 'settings';
}

@ApiTags('backups')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('admin', 'super_admin', 'administrator', 'super-administrator')
@Controller({ path: 'admin/backups', version: '1' })
export class BackupsController {
  constructor(private readonly backups: BackupsService) {}
  @Get() list() { return this.backups.list(); }
  @Post() request(@Body() dto: RequestBackupDto, @CurrentUser() user: AuthenticatedUser) {
    return this.backups.request(dto.type, user.id);
  }
}
