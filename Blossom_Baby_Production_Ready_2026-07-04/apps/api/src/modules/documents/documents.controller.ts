import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { AuthenticatedUser } from '../../common/types/request-with-context';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AddDocumentVersionDto, CreateDocumentDto } from '../orchestration/dto/orchestration.dto';
import { DocumentsService } from './documents.service';
@ApiTags('documents') @ApiBearerAuth() @UseGuards(JwtAuthGuard)
@Controller({ path: 'documents', version: '1' })
export class DocumentsController {
  constructor(private readonly documents: DocumentsService) {}
  @Post() create(@CurrentUser() user: AuthenticatedUser, @Body() dto: CreateDocumentDto) { return this.documents.create(user.id, dto); }
  @Get('family/:familyId') list(@Param('familyId') id: string, @CurrentUser() user: AuthenticatedUser) { return this.documents.list(id, user.id); }
  @Post(':id/versions') version(@Param('id') id: string, @CurrentUser() user: AuthenticatedUser, @Body() dto: AddDocumentVersionDto) { return this.documents.version(id, user.id, dto); }
}
