import { IsArray, IsBoolean, IsInt, IsOptional, IsString, Max, Min } from 'class-validator';

export class UpdateFeatureFlagDto {
  @IsBoolean()
  enabled!: boolean;
  @IsOptional() @IsArray() @IsString({ each: true })
  environments?: string[];
  @IsOptional() @IsArray() @IsString({ each: true })
  countries?: string[];
  @IsOptional() @IsArray() @IsString({ each: true })
  locales?: string[];
  @IsOptional() @IsInt() @Min(0) @Max(100)
  rolloutPercent?: number;
}
