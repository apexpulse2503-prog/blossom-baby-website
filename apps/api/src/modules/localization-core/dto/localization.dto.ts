import { IsObject, IsOptional, IsString, MaxLength } from 'class-validator';

export class UpsertTranslationDto {
  @IsString() @MaxLength(160) namespace!: string;
  @IsString() @MaxLength(300) key!: string;
  @IsString() @MaxLength(32) locale!: string;
  @IsObject() value!: Record<string, unknown>;
  @IsOptional() @IsString() @MaxLength(40) status?: string;
}

export class UpsertLocalizedContentDto {
  @IsString() @MaxLength(100) contentType!: string;
  @IsString() @MaxLength(200) contentId!: string;
  @IsString() @MaxLength(120) field!: string;
  @IsString() @MaxLength(32) locale!: string;
  @IsObject() value!: Record<string, unknown>;
}
