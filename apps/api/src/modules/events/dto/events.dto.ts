import { PlatformEventCategory } from '@prisma/client';
import { Type } from 'class-transformer';
import {
  ArrayMaxSize,
  IsArray,
  IsDateString,
  IsEnum,
  IsObject,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
  ValidateNested,
} from 'class-validator';

export class TrackEventDto {
  @IsUUID() id!: string;
  @IsString() @MaxLength(160) name!: string;
  @IsOptional() @IsEnum(PlatformEventCategory) category?: PlatformEventCategory;
  @IsDateString() occurredAt!: string;
  @IsString() @MaxLength(200) anonymousId!: string;
  @IsString() @MaxLength(200) sessionId!: string;
  @IsString() @MaxLength(1000) path!: string;
  @IsString() @MaxLength(16) language!: string;
  @IsOptional() @IsString() country?: string;
  @IsOptional() @IsString() trafficSource?: string;
  @IsOptional() @IsString() device?: string;
  @IsOptional() @IsString() browser?: string;
  @IsOptional() @IsString() os?: string;
  @IsOptional() @IsString() referrer?: string;
  @IsOptional() @IsString() utmSource?: string;
  @IsOptional() @IsString() utmMedium?: string;
  @IsOptional() @IsString() utmCampaign?: string;
  @IsOptional() @IsString() utmContent?: string;
  @IsOptional() @IsString() utmTerm?: string;
  @IsOptional() @IsObject() properties?: Record<string, unknown>;
}

export class TrackEventBatchDto {
  @IsArray()
  @ArrayMaxSize(100)
  @ValidateNested({ each: true })
  @Type(() => TrackEventDto)
  events!: TrackEventDto[];
}
