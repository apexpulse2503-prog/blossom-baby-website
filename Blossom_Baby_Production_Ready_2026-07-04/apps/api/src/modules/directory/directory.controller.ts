import { Body, Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Roles } from '../../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../permissions/roles.guard';
import { DirectoryQueryDto, UpsertDirectoryProfileDto } from '../orchestration/dto/orchestration.dto';
import { DirectoryService } from './directory.service';
@ApiTags('healthcare-directory') @Controller({ path: 'healthcare/directory', version: '1' })
export class DirectoryController {
  constructor(private readonly directory: DirectoryService) {}
  @Get() search(@Query() query: DirectoryQueryDto) { return this.directory.search(query); }
  @Post('admin') @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('healthcare', 'administrator', 'super-administrator')
  upsert(@Body() dto: UpsertDirectoryProfileDto) { return this.directory.upsert(dto); }
}
