import {
  AdvertisingType,
  CampaignStatus,
  CreativeType,
  PlacementStatus,
} from '@prisma/client';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsDateString,
  IsEnum,
  IsInt,
  IsNumber,
  IsObject,
  IsOptional,
  IsString,
  IsUrl,
  IsUUID,
  Max,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateCampaignDto {
  @IsUUID() advertiserId!: string;
  @IsString() @MaxLength(240) name!: string;
  @IsOptional() @IsString() description?: string;
  @IsEnum(AdvertisingType) campaignType!: AdvertisingType;
  @IsNumber() @Min(0) budget!: number;
  @IsOptional() @IsString() @MaxLength(3) currency?: string;
  @IsOptional() @IsDateString() startDate?: string;
  @IsOptional() @IsDateString() endDate?: string;
  @IsOptional() @IsArray() @IsString({ each: true }) targetCountries?: string[];
  @IsOptional() @IsArray() @IsString({ each: true }) targetLanguages?: string[];
  @IsOptional() @IsArray() @IsString({ each: true }) targetPages?: string[];
  @IsOptional() @IsArray() @IsString({ each: true }) targetDevices?: string[];
  @IsOptional() @IsArray() @IsString({ each: true }) targetCategories?: string[];
  @IsOptional() @IsArray() @IsString({ each: true }) targetContentTypes?: string[];
  @IsOptional() @IsObject() targeting?: Record<string, unknown>;
  @IsOptional() @IsInt() @Min(0) @Max(1000) priority?: number;
}

export class UpdateCampaignDto {
  @IsOptional() @IsString() @MaxLength(240) name?: string;
  @IsOptional() @IsString() description?: string;
  @IsOptional() @IsEnum(CampaignStatus) status?: CampaignStatus;
  @IsOptional() @IsNumber() @Min(0) budget?: number;
  @IsOptional() @IsDateString() startDate?: string;
  @IsOptional() @IsDateString() endDate?: string;
  @IsOptional() @IsArray() @IsString({ each: true }) targetCountries?: string[];
  @IsOptional() @IsArray() @IsString({ each: true }) targetLanguages?: string[];
  @IsOptional() @IsArray() @IsString({ each: true }) targetPages?: string[];
  @IsOptional() @IsArray() @IsString({ each: true }) targetDevices?: string[];
  @IsOptional() @IsObject() targeting?: Record<string, unknown>;
}

export class CreatePlacementDto {
  @IsString() @MaxLength(200) name!: string;
  @IsString() @MaxLength(200) slug!: string;
  @IsOptional() @IsString() description?: string;
  @IsString() @MaxLength(200) page!: string;
  @IsOptional() @IsString() @MaxLength(200) section?: string;
  @IsEnum(AdvertisingType) type!: AdvertisingType;
  @IsOptional() @IsEnum(PlacementStatus) status?: PlacementStatus;
  @IsOptional() @IsObject() dimensions?: Record<string, unknown>;
  @IsOptional() @IsArray() @IsString({ each: true }) deviceTypes?: string[];
}

export class CreateCreativeDto {
  @IsUUID() campaignId!: string;
  @IsString() @MaxLength(240) name!: string;
  @IsEnum(CreativeType) type!: CreativeType;
  @IsOptional() @IsUUID() assetId?: string;
  @IsOptional() @IsString() @MaxLength(300) headline?: string;
  @IsOptional() @IsString() body?: string;
  @IsOptional() @IsUrl({ require_protocol: true }) destinationUrl?: string;
  @IsOptional() @IsString() html?: string;
  @IsOptional() @IsArray() @IsUUID('4', { each: true }) placementIds?: string[];
  @IsOptional() @IsObject() metadata?: Record<string, unknown>;
}

export class AdsQueryDto {
  @IsOptional() @IsString() page?: string;
  @IsOptional() @IsString() section?: string;
  @IsOptional() @IsString() country?: string;
  @IsOptional() @IsString() language?: string;
  @IsOptional() @IsString() device?: string;
  @Type(() => Number) @IsOptional() @IsInt() @Min(1) @Max(20) limit = 5;
}
