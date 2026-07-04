import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { AuthenticatedUser } from '../../common/types/request-with-context';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateChildDto, CreateChildRecordDto } from '../ecosystem/dto/ecosystem.dto';
import { ChildrenService } from './children.service';

@ApiTags('children')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller({ path: 'children', version: '1' })
export class ChildrenController {
  constructor(private readonly children: ChildrenService) {}
  @Post('family/:familyId')
  create(@Param('familyId') familyId: string, @CurrentUser() user: AuthenticatedUser, @Body() dto: CreateChildDto) {
    return this.children.create(familyId, user.id, dto);
  }
  @Get(':id') details(@Param('id') id: string, @CurrentUser() user: AuthenticatedUser) {
    return this.children.details(id, user.id);
  }
  @Post(':id/records')
  record(@Param('id') id: string, @CurrentUser() user: AuthenticatedUser, @Body() dto: CreateChildRecordDto) {
    return this.children.record(id, user.id, dto);
  }
}
