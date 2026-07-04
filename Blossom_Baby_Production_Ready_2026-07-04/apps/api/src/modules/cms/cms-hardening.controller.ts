import { Body, Controller, Delete, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { IsBoolean, IsIn, IsObject, IsOptional, IsString, IsUUID, MaxLength } from 'class-validator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import type { AuthenticatedUser } from '../../common/types/request-with-context';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../permissions/roles.guard';
import { CmsHardeningService } from './cms-hardening.service';
class RevisionDto { @IsIn(['article','video','podcast','page','faq','media']) entityType!:string; @IsUUID() entityId!:string; @IsOptional() @IsString() @MaxLength(16) locale?:string; @IsObject() payload!:Record<string,unknown>; @IsOptional() @IsBoolean() autosave?:boolean; }
const roles = ['content-manager','editor','marketing-manager','administrator','super-administrator'];
@ApiTags('cms-revisions') @ApiBearerAuth() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(...roles)
@Controller({ path: 'cms/admin', version: '1' })
export class CmsHardeningController {
  constructor(private readonly cms:CmsHardeningService) {}
  @Post('revisions') save(@Body() dto:RevisionDto,@CurrentUser() user:AuthenticatedUser){return this.cms.saveRevision(dto,user.id);}
  @Get('revisions/:type/:id') history(@Param('type') type:string,@Param('id') id:string){return this.cms.history(type,id);}
  @Get('revision/:id') revision(@Param('id') id:string){return this.cms.revision(id);}
  @Post('locks/:type/:id') lock(@Param('type') type:string,@Param('id') id:string,@CurrentUser() user:AuthenticatedUser){return this.cms.lock(type,id,user.id);}
  @Delete('locks/:type/:id') unlock(@Param('type') type:string,@Param('id') id:string,@CurrentUser() user:AuthenticatedUser){return this.cms.unlock(type,id,user.id);}
  @Post('publishing/run') @Roles('administrator','super-administrator') publish(){return this.cms.publishDue();}
}
