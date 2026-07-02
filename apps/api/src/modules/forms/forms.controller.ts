import {
  Body,
  Controller,
  Delete,
  Get,
  Ip,
  Param,
  Patch,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { FormType } from '@prisma/client';
import type { Request } from 'express';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import type { AuthenticatedUser, RequestWithContext } from '../../common/types/request-with-context';
import { hashIp } from '../auth/auth.utils';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../permissions/roles.guard';
import { CreateFormSubmissionDto } from './dto/create-form-submission.dto';
import { FormsQueryDto, UpdateFormStatusDto } from './dto/forms-query.dto';
import { FormsService } from './forms.service';

const adminRoles = ['administrator', 'super-administrator', 'crm-manager', 'sales-manager', 'support-manager'];

@ApiTags('forms')
@Controller({ path: 'forms', version: '1' })
export class FormsController {
  constructor(private readonly forms: FormsService) {}

  @Post('early-access')
  @Throttle({ default: { limit: 10, ttl: 60_000 } })
  submitEarly(@Body() dto: CreateFormSubmissionDto, @Req() req: RequestWithContext, @Ip() ip: string) {
    return this.forms.submit(FormType.EARLY_ACCESS, dto, this.context(req, ip));
  }

  @Post('newsletter')
  @Throttle({ default: { limit: 10, ttl: 60_000 } })
  submitNewsletter(@Body() dto: CreateFormSubmissionDto, @Req() req: RequestWithContext, @Ip() ip: string) {
    return this.forms.submit(FormType.NEWSLETTER, dto, this.context(req, ip));
  }

  @Post('contact')
  @Throttle({ default: { limit: 10, ttl: 60_000 } })
  submitContact(@Body() dto: CreateFormSubmissionDto, @Req() req: RequestWithContext, @Ip() ip: string) {
    return this.forms.submit(FormType.CONTACT, dto, this.context(req, ip));
  }

  @Post('healthcare')
  @Throttle({ default: { limit: 10, ttl: 60_000 } })
  submitHealthcare(@Body() dto: CreateFormSubmissionDto, @Req() req: RequestWithContext, @Ip() ip: string) {
    return this.forms.submit(FormType.HEALTHCARE_PARTNER, dto, this.context(req, ip));
  }

  @Post(['advertiser', 'advertisers'])
  @Throttle({ default: { limit: 10, ttl: 60_000 } })
  submitAdvertiser(@Body() dto: CreateFormSubmissionDto, @Req() req: RequestWithContext, @Ip() ip: string) {
    return this.forms.submit(FormType.ADVERTISER, dto, this.context(req, ip));
  }

  @Post(['investor', 'investors'])
  @Throttle({ default: { limit: 10, ttl: 60_000 } })
  submitInvestor(@Body() dto: CreateFormSubmissionDto, @Req() req: RequestWithContext, @Ip() ip: string) {
    return this.forms.submit(FormType.INVESTOR, dto, this.context(req, ip));
  }

  @Post('press')
  @Throttle({ default: { limit: 10, ttl: 60_000 } })
  submitPress(@Body() dto: CreateFormSubmissionDto, @Req() req: RequestWithContext, @Ip() ip: string) {
    return this.forms.submit(FormType.PRESS, dto, this.context(req, ip));
  }

  @Post('partner')
  @Throttle({ default: { limit: 10, ttl: 60_000 } })
  submitPartner(@Body() dto: CreateFormSubmissionDto, @Req() req: RequestWithContext, @Ip() ip: string) {
    return this.forms.submit(FormType.PARTNER, dto, this.context(req, ip));
  }

  @Post('ask-leia')
  @Throttle({ default: { limit: 10, ttl: 60_000 } })
  submitAskLeia(@Body() dto: CreateFormSubmissionDto, @Req() req: RequestWithContext, @Ip() ip: string) {
    return this.forms.submit(FormType.ASK_LEIA, dto, this.context(req, ip));
  }

  @Post('media-request')
  @Throttle({ default: { limit: 10, ttl: 60_000 } })
  submitMedia(@Body() dto: CreateFormSubmissionDto, @Req() req: RequestWithContext, @Ip() ip: string) {
    return this.forms.submit(FormType.MEDIA_REQUEST, dto, this.context(req, ip));
  }

  @Get()
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(...adminRoles)
  @ApiOperation({ summary: 'List form submissions for CRM administrators' })
  list(@Query() query: FormsQueryDto) {
    return this.forms.list(query);
  }

  @Get(':id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(...adminRoles)
  get(@Param('id') id: string) {
    return this.forms.get(id);
  }

  @Patch(':id/status')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(...adminRoles)
  updateStatus(
    @Param('id') id: string,
    @Body() dto: UpdateFormStatusDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.forms.updateStatus(id, dto.status, user.id);
  }

  @Delete(':id')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('administrator', 'super-administrator')
  remove(@Param('id') id: string, @CurrentUser() user: AuthenticatedUser) {
    return this.forms.remove(id, user.id);
  }

  private context(request: RequestWithContext & Request, ip: string) {
    const userAgent = request.header('user-agent')?.slice(0, 1000);
    return {
      ipAddress: hashIp(ip || request.socket.remoteAddress || 'unknown'),
      userAgent,
      deviceType: /iPad|Tablet/i.test(userAgent ?? '')
        ? 'tablet'
        : /Android|iPhone|Mobile/i.test(userAgent ?? '')
          ? 'mobile'
          : 'desktop',
      browser: /Edg/i.test(userAgent ?? '')
        ? 'Edge'
        : /Chrome/i.test(userAgent ?? '')
          ? 'Chrome'
          : /Safari/i.test(userAgent ?? '')
            ? 'Safari'
            : /Firefox/i.test(userAgent ?? '')
              ? 'Firefox'
              : 'Unknown',
      requestId: request.requestId,
    };
  }
}
