import { ContentStatus, CmsPageStatus, MediaType } from '@prisma/client';
import { Type } from 'class-transformer';
import { PartialType } from '@nestjs/swagger';
import {
  IsArray,
  IsBoolean,
  IsDateString,
  IsEnum,
  IsInt,
  IsObject,
  IsOptional,
  IsString,
  IsUrl,
  IsUUID,
  Max,
  MaxLength,
  Min,
} from 'class-validator';

export class SeoDto {
  @IsOptional() @IsString() @MaxLength(300) metaTitle?: string;
  @IsOptional() @IsString() @MaxLength(500) metaDescription?: string;
  @IsOptional() @IsArray() @IsString({ each: true }) keywords?: string[];
  @IsOptional() @IsUrl({ require_protocol: true }) canonical?: string;
  @IsOptional() @IsObject() openGraph?: Record<string, unknown>;
  @IsOptional() @IsObject() structuredData?: Record<string, unknown>;
}

export class CreateArticleDto {
  @IsString() @MaxLength(300) title!: string;
  @IsString() @MaxLength(240) slug!: string;
  @IsOptional() @IsString() excerpt?: string;
  @IsString() content!: string;
  @IsOptional() @IsString() @MaxLength(16) locale?: string;
  @IsOptional() @IsUUID() authorId?: string;
  @IsOptional() @IsEnum(ContentStatus) status?: ContentStatus;
  @IsOptional() @IsUUID() featuredImageId?: string;
  @IsOptional() @IsBoolean() featured?: boolean;
  @IsOptional() @IsBoolean() sponsored?: boolean;
  @IsOptional() @IsString() sponsorLabel?: string;
  @IsOptional() @IsArray() @IsUUID('4', { each: true }) categoryIds?: string[];
  @IsOptional() @IsArray() @IsUUID('4', { each: true }) tagIds?: string[];
  @IsOptional() @IsArray() @IsUUID('4', { each: true }) relatedArticleIds?: string[];
  @IsOptional() @IsDateString() scheduledAt?: string;
  @IsOptional() @IsObject() seo?: SeoDto;
}

export class CreateVideoDto {
  @IsString() @MaxLength(300) title!: string;
  @IsString() @MaxLength(240) slug!: string;
  @IsOptional() @IsString() description?: string;
  @IsOptional() @IsString() locale?: string;
  @IsOptional() @IsUUID() authorId?: string;
  @IsOptional() @IsEnum(ContentStatus) status?: ContentStatus;
  @IsOptional() @IsUUID() thumbnailId?: string;
  @IsOptional() @IsUrl({ require_protocol: true }) externalUrl?: string;
  @IsOptional() @IsString() provider?: string;
  @IsOptional() @IsString() externalId?: string;
  @IsOptional() @IsInt() @Min(0) durationSeconds?: number;
  @IsOptional() @IsBoolean() featured?: boolean;
  @IsOptional() @IsArray() @IsUUID('4', { each: true }) categoryIds?: string[];
  @IsOptional() @IsArray() @IsUUID('4', { each: true }) tagIds?: string[];
  @IsOptional() @IsDateString() scheduledAt?: string;
  @IsOptional() @IsObject() seo?: SeoDto;
}

export class CreatePodcastDto {
  @IsString() @MaxLength(300) title!: string;
  @IsString() @MaxLength(240) slug!: string;
  @IsOptional() @IsString() description?: string;
  @IsOptional() @IsString() locale?: string;
  @IsOptional() @IsUUID() authorId?: string;
  @IsOptional() @IsEnum(ContentStatus) status?: ContentStatus;
  @IsOptional() @IsUUID() audioAssetId?: string;
  @IsOptional() @IsInt() @Min(0) episodeNumber?: number;
  @IsOptional() @IsInt() @Min(0) seasonNumber?: number;
  @IsOptional() @IsInt() @Min(0) durationSeconds?: number;
  @IsOptional() @IsBoolean() featured?: boolean;
  @IsOptional() @IsArray() @IsUUID('4', { each: true }) categoryIds?: string[];
  @IsOptional() @IsArray() @IsUUID('4', { each: true }) tagIds?: string[];
  @IsOptional() @IsDateString() scheduledAt?: string;
  @IsOptional() @IsObject() seo?: SeoDto;
}

export class CreateTaxonomyDto {
  @IsString() @MaxLength(160) name!: string;
  @IsString() @MaxLength(160) slug!: string;
  @IsOptional() @IsString() description?: string;
  @IsOptional() @IsString() locale?: string;
}

export class CreateMediaDto {
  @IsString() @MaxLength(240) name!: string;
  @IsString() @MaxLength(240) slug!: string;
  @IsEnum(MediaType) type!: MediaType;
  @IsString() @MaxLength(200) mimeType!: string;
  @Type(() => Number) @IsInt() @Min(0) size!: number;
  @IsUrl({ require_protocol: true }) url!: string;
  @IsOptional() @IsUrl({ require_protocol: true }) thumbnail?: string;
  @IsOptional() @IsString() @MaxLength(500) alt?: string;
  @IsOptional() @IsString() @MaxLength(300) title?: string;
  @IsOptional() @IsString() description?: string;
  @IsOptional() @IsString() provider?: string;
  @IsOptional() @IsString() storageKey?: string;
  @IsOptional() @IsObject() metadata?: Record<string, unknown>;
}

export class CreatePageDto {
  @IsString() @MaxLength(240) name!: string;
  @IsString() @MaxLength(240) slug!: string;
  @IsOptional() @IsString() locale?: string;
  @IsOptional() @IsEnum(CmsPageStatus) status?: CmsPageStatus;
  @IsArray() sections!: Record<string, unknown>[];
  @IsOptional() @IsDateString() scheduledAt?: string;
  @IsOptional() @IsObject() seo?: SeoDto;
}

export class CreateFaqDto {
  @IsString() question!: string;
  @IsString() answer!: string;
  @IsOptional() @IsString() category?: string;
  @IsOptional() @IsString() locale?: string;
  @IsOptional() @IsEnum(ContentStatus) status?: ContentStatus;
  @IsOptional() @IsInt() @Min(0) sortOrder?: number;
}

export class ContentQueryDto {
  @IsOptional() @IsString() locale?: string;
  @IsOptional() @IsString() category?: string;
  @IsOptional() @IsString() tag?: string;
  @IsOptional() @IsBoolean() @Type(() => Boolean) featured?: boolean;
  @Type(() => Number) @IsOptional() @IsInt() @Min(1) page = 1;
  @Type(() => Number) @IsOptional() @IsInt() @Min(1) @Max(100) pageSize = 20;
}

export class UpdateArticleDto extends PartialType(CreateArticleDto) {}
export class UpdateVideoDto extends PartialType(CreateVideoDto) {}
export class UpdatePodcastDto extends PartialType(CreatePodcastDto) {}
export class UpdatePageDto extends PartialType(CreatePageDto) {}
export class UpdateFaqDto extends PartialType(CreateFaqDto) {}
export class UpdateMediaDto extends PartialType(CreateMediaDto) {}
