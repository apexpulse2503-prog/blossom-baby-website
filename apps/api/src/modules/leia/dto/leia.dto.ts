import { RecommendationOutcomeType } from '@prisma/client';
import { Type } from 'class-transformer';
import {
  IsBoolean,
  IsIn,
  IsInt,
  IsObject,
  IsOptional,
  IsString,
  IsUUID,
  Max,
  MaxLength,
  Min,
} from 'class-validator';

export class LeiaChatDto {
  @IsOptional() @IsUUID() conversationId?: string;
  @IsString() @MaxLength(8000) message!: string;
  @IsOptional() @IsIn(['text', 'voice', 'video']) mode?: string;
  @IsOptional() @IsString() @MaxLength(16) language?: string;
  @IsOptional() @IsString() country?: string;
  @IsOptional() @IsString() @MaxLength(200) anonymousId?: string;
  @IsOptional() @IsString() @MaxLength(200) sessionId?: string;
  @IsOptional() @IsString() pagePath?: string;
  @IsOptional() @IsString() quickTopic?: string;
  @IsOptional() @IsObject() metadata?: Record<string, unknown>;
}

export class LeiaFeedbackDto {
  @IsUUID() conversationId!: string;
  @IsOptional() @IsUUID() messageId?: string;
  @IsOptional() @IsInt() @Min(1) @Max(5) rating?: number;
  @IsOptional() @IsBoolean() helpful?: boolean;
  @IsOptional() @IsString() @MaxLength(2000) comment?: string;
}

export class RecommendationQueryDto {
  @IsOptional() @IsString() language?: string;
  @IsOptional() @IsString() country?: string;
  @IsOptional() @IsString() pagePath?: string;
  @IsOptional() @IsString() anonymousId?: string;
  @Type(() => Number) @IsOptional() @IsInt() @Min(1) @Max(20) limit = 6;
}

export class RecommendationOutcomeDto {
  @IsUUID() recommendationId!: string;
  @IsIn(Object.values(RecommendationOutcomeType)) outcome!: RecommendationOutcomeType;
}

export class SearchQueryDto {
  @IsString() @MaxLength(500) q!: string;
  @IsOptional() @IsString() language?: string;
  @IsOptional() @IsString() country?: string;
  @Type(() => Number) @IsOptional() @IsInt() @Min(1) @Max(50) limit = 10;
}

export class PersonalizationDto {
  @IsString() language!: string;
  @IsOptional() @IsString() country?: string;
  @IsOptional() @IsString() anonymousId?: string;
  @IsOptional() @IsString() pagePath?: string;
}

export class LeiaContextQueryDto {
  @IsUUID() familyId!: string;
  @IsOptional() @IsUUID() childId?: string;
  @IsOptional() @IsUUID() pregnancyId?: string;
}
