import { Body, Controller, Get, Param, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import type { AuthenticatedUser } from '../../common/types/request-with-context';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../permissions/roles.guard';
import {
  CreateCommentDto,
  CreateCommunityDto,
  CreatePostDto,
  PageQueryDto,
  ReportPostDto,
} from '../ecosystem/dto/ecosystem.dto';
import { CommunityService } from './community.service';

@ApiTags('community')
@Controller({ path: 'communities', version: '1' })
export class CommunityController {
  constructor(private readonly community: CommunityService) {}
  @Get() discover(@Query() query: PageQueryDto) { return this.community.discover(query); }
  @Get(':id/posts') feed(@Param('id') id: string, @Query() query: PageQueryDto) {
    return this.community.feed(id, query);
  }
  @Post() @ApiBearerAuth() @UseGuards(JwtAuthGuard)
  create(@CurrentUser() user: AuthenticatedUser, @Body() dto: CreateCommunityDto) {
    return this.community.create(user.id, dto);
  }
  @Post(':id/join') @ApiBearerAuth() @UseGuards(JwtAuthGuard)
  join(@Param('id') id: string, @CurrentUser() user: AuthenticatedUser) {
    return this.community.join(id, user.id);
  }
  @Post(':id/posts') @ApiBearerAuth() @UseGuards(JwtAuthGuard)
  post(@Param('id') id: string, @CurrentUser() user: AuthenticatedUser, @Body() dto: CreatePostDto) {
    return this.community.createPost(id, user.id, dto);
  }
  @Post('posts/:id/comments') @ApiBearerAuth() @UseGuards(JwtAuthGuard)
  comment(@Param('id') id: string, @CurrentUser() user: AuthenticatedUser, @Body() dto: CreateCommentDto) {
    return this.community.comment(id, user.id, dto);
  }
  @Post('posts/:id/like') @ApiBearerAuth() @UseGuards(JwtAuthGuard)
  like(@Param('id') id: string, @CurrentUser() user: AuthenticatedUser) {
    return this.community.like(id, user.id);
  }
  @Post('posts/:id/bookmark') @ApiBearerAuth() @UseGuards(JwtAuthGuard)
  bookmark(@Param('id') id: string, @CurrentUser() user: AuthenticatedUser) {
    return this.community.bookmark(id, user.id);
  }
  @Post('posts/:id/report') @ApiBearerAuth() @UseGuards(JwtAuthGuard)
  report(@Param('id') id: string, @CurrentUser() user: AuthenticatedUser, @Body() dto: ReportPostDto) {
    return this.community.report(id, user.id, dto);
  }
  @Get('admin/moderation') @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('moderator', 'administrator', 'super-administrator')
  moderation() { return this.community.moderationQueue(); }
}
