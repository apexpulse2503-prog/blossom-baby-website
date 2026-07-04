import { LeadStatus, LeadType } from '@prisma/client';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  IsUUID,
  Max,
  MaxLength,
  Min,
} from 'class-validator';

export class CrmLeadsQueryDto {
  @IsOptional() @IsEnum(LeadType) leadType?: LeadType;
  @IsOptional() @IsEnum(LeadStatus) status?: LeadStatus;
  @IsOptional() @IsString() country?: string;
  @IsOptional() @IsString() language?: string;
  @IsOptional() @IsString() @MaxLength(200) search?: string;
  @IsOptional() @IsString() tag?: string;
  @Type(() => Number) @IsOptional() @IsInt() @Min(0) minScore?: number;
  @Type(() => Number) @IsOptional() @IsInt() @Min(1) page = 1;
  @Type(() => Number) @IsOptional() @IsInt() @Min(1) @Max(100) pageSize = 25;
}

export class UpdateLeadDto {
  @IsOptional() @IsEnum(LeadStatus) status?: LeadStatus;
  @IsOptional() @IsUUID() assignedToId?: string;
  @IsOptional() @IsString() @MaxLength(200) fullName?: string;
  @IsOptional() @IsString() @MaxLength(240) companyName?: string;
  @IsOptional() @IsString() @MaxLength(160) role?: string;
}

export class AddLeadNoteDto {
  @IsString()
  @MaxLength(8000)
  body!: string;
}

export class AddLeadTagsDto {
  @IsArray()
  @IsString({ each: true })
  tags!: string[];
}
