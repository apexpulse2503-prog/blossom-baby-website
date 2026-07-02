import { Body, Controller, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Roles } from '../../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../permissions/roles.guard';
import { CmsService } from './cms.service';
import {
  ContentQueryDto,
  CreateArticleDto,
  CreateFaqDto,
  CreateMediaDto,
  CreatePageDto,
  CreatePodcastDto,
  CreateTaxonomyDto,
  CreateVideoDto,
  UpdateArticleDto,
  UpdatePodcastDto,
  UpdatePageDto,
  UpdateFaqDto,
  UpdateMediaDto,
  UpdateVideoDto,
} from './dto/cms.dto';

const contentRoles = ['content-manager', 'editor', 'marketing-manager', 'administrator', 'super-administrator'];

@ApiTags('cms')
@Controller({ path: '', version: '1' })
export class CmsController {
  constructor(private readonly cms: CmsService) {}

  @Get('articles') articles(@Query() query: ContentQueryDto) { return this.cms.articles(query); }
  @Get('articles/:slug') article(@Param('slug') slug: string) { return this.cms.article(slug); }
  @Get('videos') videos(@Query() query: ContentQueryDto) { return this.cms.videos(query); }
  @Get('videos/:slug') video(@Param('slug') slug: string) { return this.cms.video(slug); }
  @Get('podcasts') podcasts(@Query() query: ContentQueryDto) { return this.cms.podcasts(query); }
  @Get('podcasts/:slug') podcast(@Param('slug') slug: string) { return this.cms.podcast(slug); }
  @Get('categories') categories() { return this.cms.categories(); }
  @Get('knowledge') knowledge(@Query() query: ContentQueryDto) { return this.cms.knowledge(query); }
  @Get('faqs') faqs(@Query('locale') locale?: string) { return this.cms.faqs(locale); }

  @Get('cms/admin/articles')
  @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...contentRoles)
  adminArticles(@Query() query: ContentQueryDto) { return this.cms.articles(query, true); }

  @Post('cms/admin/articles')
  @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...contentRoles)
  createArticle(@Body() dto: CreateArticleDto) { return this.cms.createArticle(dto); }

  @Patch('cms/admin/articles/:id')
  @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...contentRoles)
  updateArticle(@Param('id') id: string, @Body() dto: UpdateArticleDto) { return this.cms.updateArticle(id, dto); }

  @Post('cms/admin/videos')
  @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...contentRoles)
  createVideo(@Body() dto: CreateVideoDto) { return this.cms.createVideo(dto); }

  @Get('cms/admin/videos')
  @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...contentRoles)
  adminVideos(@Query() query: ContentQueryDto) { return this.cms.videos(query, true); }

  @Patch('cms/admin/videos/:id')
  @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...contentRoles)
  updateVideo(@Param('id') id: string, @Body() dto: UpdateVideoDto) { return this.cms.updateVideo(id, dto); }

  @Post('cms/admin/podcasts')
  @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...contentRoles)
  createPodcast(@Body() dto: CreatePodcastDto) { return this.cms.createPodcast(dto); }

  @Patch('cms/admin/podcasts/:id')
  @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...contentRoles)
  updatePodcast(@Param('id') id: string, @Body() dto: UpdatePodcastDto) { return this.cms.updatePodcast(id, dto); }

  @Post('cms/admin/categories')
  @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...contentRoles)
  createCategory(@Body() dto: CreateTaxonomyDto) { return this.cms.createCategory(dto); }

  @Get('cms/admin/tags')
  @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...contentRoles)
  tags() { return this.cms.tags(); }

  @Post('cms/admin/tags')
  @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...contentRoles)
  createTag(@Body() dto: CreateTaxonomyDto) { return this.cms.createTag(dto); }

  @Get('cms/admin/media')
  @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...contentRoles)
  media() { return this.cms.media(); }

  @Post('cms/admin/media')
  @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...contentRoles)
  createMedia(@Body() dto: CreateMediaDto) { return this.cms.createMedia(dto); }

  @Patch('cms/admin/media/:id')
  @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...contentRoles)
  updateMedia(@Param('id') id: string, @Body() dto: UpdateMediaDto) { return this.cms.updateMedia(id, dto); }

  @Get('cms/admin/pages')
  @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...contentRoles)
  pages() { return this.cms.pages(); }

  @Post('cms/admin/pages')
  @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...contentRoles)
  createPage(@Body() dto: CreatePageDto) { return this.cms.createPage(dto); }

  @Patch('cms/admin/pages/:id')
  @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...contentRoles)
  updatePage(@Param('id') id: string, @Body() dto: UpdatePageDto) { return this.cms.updatePage(id, dto); }

  @Get('cms/admin/faqs')
  @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...contentRoles)
  adminFaqs(@Query('locale') locale?: string) { return this.cms.faqs(locale, true); }

  @Post('cms/admin/faqs')
  @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...contentRoles)
  createFaq(@Body() dto: CreateFaqDto) { return this.cms.createFaq(dto); }

  @Patch('cms/admin/faqs/:id')
  @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...contentRoles)
  updateFaq(@Param('id') id: string, @Body() dto: UpdateFaqDto) { return this.cms.updateFaq(id, dto); }
}
