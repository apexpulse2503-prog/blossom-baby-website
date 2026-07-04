import {
  Body,
  Controller,
  Get,
  Headers,
  HttpCode,
  HttpStatus,
  Ip,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import type { Request } from 'express';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { AuthenticatedUser } from '../../common/types/request-with-context';
import { AuthService } from './auth.service';
import { hashIp } from './auth.utils';
import { LoginDto } from './dto/login.dto';
import { RefreshDto } from './dto/refresh.dto';
import { RegisterDto } from './dto/register.dto';
import { RequestRecoveryDto, ResetPasswordDto } from './dto/recovery.dto';
import { TokenDto } from './dto/token.dto';
import { JwtAuthGuard } from './jwt-auth.guard';
import { PhoneLoginDto, PhoneRegisterDto, VerifyPhoneDto } from './dto/phone-auth.dto';

@ApiTags('authentication')
@Controller({ path: 'auth', version: '1' })
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Post('register')
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  @ApiOperation({ summary: 'Register a user and create the first device session' })
  register(
    @Body() dto: RegisterDto,
    @Req() request: Request,
    @Ip() ip: string,
    @Headers('x-device-id') deviceId?: string,
  ) {
    return this.auth.register(dto, this.context(request, ip, deviceId));
  }

  @Post('phone/register')
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  registerPhone(
    @Body() dto: PhoneRegisterDto,
    @Req() request: Request,
    @Ip() ip: string,
    @Headers('x-device-id') deviceId?: string,
  ) {
    return this.auth.registerPhone(dto, this.context(request, ip, deviceId));
  }

  @Post('login')
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Authenticate with email and password' })
  login(
    @Body() dto: LoginDto,
    @Req() request: Request,
    @Ip() ip: string,
    @Headers('x-device-id') deviceId?: string,
  ) {
    return this.auth.login(
      dto,
      this.context(request, ip, deviceId, dto.deviceName, dto.rememberMe),
    );
  }

  @Post('phone/login')
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  @HttpCode(HttpStatus.OK)
  loginPhone(
    @Body() dto: PhoneLoginDto,
    @Req() request: Request,
    @Ip() ip: string,
    @Headers('x-device-id') deviceId?: string,
  ) {
    return this.auth.loginPhone(
      dto,
      this.context(request, ip, deviceId, dto.deviceName, dto.rememberMe),
    );
  }

  @Post('sessions')
  @HttpCode(HttpStatus.OK)
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  @ApiOperation({ summary: 'Compatibility alias for creating an authenticated session' })
  createSession(
    @Body() dto: LoginDto,
    @Req() request: Request,
    @Ip() ip: string,
    @Headers('x-device-id') deviceId?: string,
  ) {
    return this.auth.login(dto, this.context(request, ip, deviceId, dto.deviceName));
  }

  @Post('refresh')
  @Throttle({ default: { limit: 10, ttl: 60_000 } })
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Rotate a refresh token and issue a new token pair' })
  refresh(
    @Body() dto: RefreshDto,
    @Req() request: Request,
    @Ip() ip: string,
    @Headers('x-device-id') deviceId?: string,
  ) {
    return this.auth.refresh(dto.refreshToken, this.context(request, ip, deviceId));
  }

  @Post('logout')
  @HttpCode(HttpStatus.OK)
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  logout(@CurrentUser() user: AuthenticatedUser) {
    return this.auth.logout(user.sessionId, user.id);
  }

  @Post('logout-all')
  @HttpCode(HttpStatus.OK)
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  logoutAll(@CurrentUser() user: AuthenticatedUser) {
    return this.auth.revokeAll(user.id);
  }

  @Post('email/verify')
  @HttpCode(HttpStatus.OK)
  verifyEmail(@Body() dto: TokenDto) {
    return this.auth.verifyEmail(dto.token);
  }

  @Post('phone/verify')
  @HttpCode(HttpStatus.OK)
  verifyPhone(@Body() dto: VerifyPhoneDto) {
    return this.auth.verifyPhone(dto.token);
  }

  @Post('password/recovery')
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  @HttpCode(HttpStatus.ACCEPTED)
  requestRecovery(@Body() dto: RequestRecoveryDto) {
    return this.auth.requestRecovery(dto.email);
  }

  @Post('password/reset')
  @HttpCode(HttpStatus.OK)
  resetPassword(@Body() dto: ResetPasswordDto) {
    return this.auth.resetPassword(dto);
  }

  @Get('social/providers')
  socialProviders() {
    return this.auth.socialProviders();
  }

  @Get('google')
  googleStart() { return this.auth.oauthReadiness('google'); }

  @Get('google/callback')
  googleCallback() { return this.auth.oauthReadiness('google'); }

  @Get('apple')
  appleStart() { return this.auth.oauthReadiness('apple'); }

  @Post('apple/callback')
  appleCallback() { return this.auth.oauthReadiness('apple'); }

  private context(
    request: Request,
    ip: string,
    deviceId?: string,
    deviceName?: string,
    rememberMe?: boolean,
  ) {
    const userAgent = request.header('user-agent')?.slice(0, 1000);
    return {
      deviceId: deviceId?.slice(0, 200) || 'unknown-device',
      deviceName,
      userAgent,
      ipHash: hashIp(ip || request.socket.remoteAddress || 'unknown'),
      country: request.header('cf-ipcountry')?.slice(0, 2).toUpperCase(),
      browser: this.browser(userAgent),
      platform: this.platform(userAgent),
      rememberMe,
    };
  }

  private browser(userAgent?: string) {
    if (!userAgent) return undefined;
    if (userAgent.includes('Edg/')) return 'Edge';
    if (userAgent.includes('Chrome/')) return 'Chrome';
    if (userAgent.includes('Firefox/')) return 'Firefox';
    if (userAgent.includes('Safari/')) return 'Safari';
    return 'Other';
  }

  private platform(userAgent?: string) {
    if (!userAgent) return 'UNKNOWN' as const;
    if (/iPhone|iPad/.test(userAgent)) return 'IOS' as const;
    if (/Android/.test(userAgent)) return /Tablet/.test(userAgent) ? 'TABLET' as const : 'ANDROID' as const;
    if (/Windows|Macintosh|Linux/.test(userAgent)) return 'DESKTOP' as const;
    return 'WEB' as const;
  }
}
