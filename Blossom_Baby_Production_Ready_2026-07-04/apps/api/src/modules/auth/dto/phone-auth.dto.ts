import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsOptional, IsString, Matches, MaxLength, MinLength } from 'class-validator';

const phonePattern = /^\+[1-9]\d{7,14}$/;

export class PhoneRegisterDto {
  @ApiProperty({ example: '+380501234567' })
  @Matches(phonePattern)
  phone!: string;

  @ApiProperty({ minLength: 12 })
  @IsString() @MinLength(12) @MaxLength(128)
  @Matches(/[a-z]/) @Matches(/[A-Z]/) @Matches(/\d/)
  password!: string;

  @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(100)
  firstName?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(100)
  lastName?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(16)
  language?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(2)
  country?: string;
}

export class PhoneLoginDto {
  @Matches(phonePattern)
  phone!: string;
  @IsString() @MinLength(1) @MaxLength(128)
  password!: string;
  @IsOptional() @IsString() @MaxLength(200)
  deviceName?: string;
  @IsOptional() @IsBoolean()
  rememberMe?: boolean;
}

export class VerifyPhoneDto {
  @IsString() @MinLength(20) @MaxLength(500)
  token!: string;
}
