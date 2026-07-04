import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { AuthenticatedUser } from '../../common/types/request-with-context';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import {
  CreateFamilyDto,
  CreatePregnancyDto,
  InviteFamilyMemberDto,
  TimelineEventDto,
  CreateFamilyInvitationDto,
  ChangeFamilyMemberDto,
} from '../ecosystem/dto/ecosystem.dto';
import { FamilyService } from './family.service';

@ApiTags('families')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller({ path: 'families', version: '1' })
export class FamilyController {
  constructor(private readonly families: FamilyService) {}
  @Post() create(@CurrentUser() user: AuthenticatedUser, @Body() dto: CreateFamilyDto) {
    return this.families.create(user.id, dto);
  }
  @Get() mine(@CurrentUser() user: AuthenticatedUser) { return this.families.mine(user.id); }
  @Post(':id/members')
  invite(@Param('id') id: string, @CurrentUser() user: AuthenticatedUser, @Body() dto: InviteFamilyMemberDto) {
    return this.families.invite(id, user.id, dto);
  }
  @Post(':id/pregnancies')
  pregnancy(@Param('id') id: string, @CurrentUser() user: AuthenticatedUser, @Body() dto: CreatePregnancyDto) {
    return this.families.createPregnancy(id, user.id, dto);
  }
  @Post(':id/timeline')
  timeline(@Param('id') id: string, @CurrentUser() user: AuthenticatedUser, @Body() dto: TimelineEventDto) {
    return this.families.addTimeline(id, user.id, dto);
  }
  @Post(':id/invitations')
  createInvitation(@Param('id') id: string, @CurrentUser() user: AuthenticatedUser, @Body() dto: CreateFamilyInvitationDto) {
    return this.families.createInvitation(id, user.id, dto);
  }
  @Post('invitations/:token/accept')
  accept(@Param('token') token: string, @CurrentUser() user: AuthenticatedUser) {
    return this.families.respondInvitation(token, user.id, true);
  }
  @Post('invitations/:token/reject')
  reject(@Param('token') token: string, @CurrentUser() user: AuthenticatedUser) {
    return this.families.respondInvitation(token, user.id, false);
  }
  @Patch(':id/members/:memberId')
  changeMember(@Param('id') id: string, @Param('memberId') memberId: string, @CurrentUser() user: AuthenticatedUser, @Body() dto: ChangeFamilyMemberDto) {
    return this.families.changeMember(id, memberId, user.id, dto);
  }
  @Delete(':id/members/:memberId')
  removeMember(@Param('id') id: string, @Param('memberId') memberId: string, @CurrentUser() user: AuthenticatedUser) {
    return this.families.removeMember(id, memberId, user.id);
  }
}
