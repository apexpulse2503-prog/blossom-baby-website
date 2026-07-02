import { Body, Controller, Get, Header, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import type { AuthenticatedUser } from '../../common/types/request-with-context';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../permissions/roles.guard';
import { CrmService } from './crm.service';
import { AddLeadNoteDto, AddLeadTagsDto, CrmLeadsQueryDto, UpdateLeadDto } from './dto/crm.dto';

const crmRoles = ['administrator', 'super-administrator', 'crm-manager', 'sales-manager', 'support-manager'];

@ApiTags('crm')
@ApiBearerAuth()
@Controller({ path: 'crm', version: '1' })
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(...crmRoles)
export class CrmController {
  constructor(private readonly crm: CrmService) {}

  @Get('leads')
  list(@Query() query: CrmLeadsQueryDto) {
    return this.crm.list(query);
  }

  @Get('leads/export')
  @Header('Content-Type', 'text/csv; charset=utf-8')
  @Header('Content-Disposition', 'attachment; filename="blossom-leads.csv"')
  export(@Query() query: CrmLeadsQueryDto) { return this.crm.exportCsv(query); }

  @Get('leads/:id')
  detail(@Param('id') id: string) {
    return this.crm.detail(id);
  }

  @Patch('leads/:id')
  update(@Param('id') id: string, @Body() dto: UpdateLeadDto, @CurrentUser() user: AuthenticatedUser) {
    return this.crm.update(id, dto, user.id);
  }

  @Post('leads/:id/notes')
  note(@Param('id') id: string, @Body() dto: AddLeadNoteDto, @CurrentUser() user: AuthenticatedUser) {
    return this.crm.addNote(id, dto, user.id);
  }

  @Post('leads/:id/tags')
  tags(@Param('id') id: string, @Body() dto: AddLeadTagsDto, @CurrentUser() user: AuthenticatedUser) {
    return this.crm.addTags(id, dto, user.id);
  }

  @Get('dashboard')
  dashboard() {
    return this.crm.dashboard();
  }
}
