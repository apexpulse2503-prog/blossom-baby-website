import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Roles } from '../../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../permissions/roles.guard';
import { CreateUploadDto } from './dto/create-upload.dto';
import { FilesService } from './files.service';

@ApiTags('files')
@ApiBearerAuth()
@Controller({ path: 'files', version: '1' })
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('content-manager', 'editor', 'ad-manager', 'marketing-manager', 'administrator', 'super-administrator')
export class FilesController {
  constructor(private readonly files: FilesService) {}

  @Post('admin/uploads')
  prepare(@Body() dto: CreateUploadDto) {
    return this.files.prepareUpload(dto);
  }
}
