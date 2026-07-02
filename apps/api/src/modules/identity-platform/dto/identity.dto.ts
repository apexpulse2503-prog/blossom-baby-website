import { IsArray, IsBoolean, IsObject, IsOptional, IsString, IsUUID, MaxLength } from 'class-validator';

export class UpdatePreferencesDto {
  @IsOptional() @IsString() @MaxLength(40) theme?: string;
  @IsOptional() @IsString() @MaxLength(16) language?: string;
  @IsOptional() @IsObject() notificationPreferences?: Record<string, unknown>;
  @IsOptional() @IsObject() emailPreferences?: Record<string, unknown>;
  @IsOptional() @IsObject() marketingPreferences?: Record<string, unknown>;
  @IsOptional() @IsObject() privacyPreferences?: Record<string, unknown>;
}

export class UpdateConsentDto {
  @IsString() @MaxLength(160) purpose!: string;
  @IsString() @MaxLength(80) version!: string;
  @IsBoolean() granted!: boolean;
  @IsOptional() @IsString() country?: string;
  @IsOptional() @IsString() locale?: string;
  @IsOptional() @IsObject() evidence?: Record<string, unknown>;
}

export class TrustDeviceDto {
  @IsString() @MaxLength(200) deviceId!: string;
  @IsOptional() @IsString() @MaxLength(200) name?: string;
}

export class BlockDeviceDto {
  @IsString() @MaxLength(200) deviceId!: string;
  @IsString() @MaxLength(200) reason!: string;
  @IsOptional() @IsUUID() userId?: string;
}

export class CreateRoleDto {
  @IsString() @MaxLength(80) key!: string;
  @IsString() @MaxLength(120) name!: string;
  @IsOptional() @IsString() description?: string;
  @IsOptional() @IsArray() @IsString({ each: true }) permissionKeys?: string[];
}

export class AssignRoleDto {
  @IsUUID() userId!: string;
  @IsString() @MaxLength(80) roleKey!: string;
}

export class CreatePermissionDto {
  @IsString() @MaxLength(160) key!: string;
  @IsOptional() @IsString() @MaxLength(160) externalKey?: string;
  @IsString() @MaxLength(80) resource!: string;
  @IsString() @MaxLength(80) action!: string;
  @IsOptional() @IsString() groupKey?: string;
}
