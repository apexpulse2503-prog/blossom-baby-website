import { IsBoolean, IsObject, IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateSettingDto {
  @IsObject()
  value!: Record<string, unknown>;
  @IsOptional() @IsString() @MaxLength(100)
  category?: string;
  @IsOptional() @IsBoolean()
  isPublic?: boolean;
  @IsOptional() @IsBoolean()
  isSensitive?: boolean;
  @IsOptional() @IsString() @MaxLength(40)
  environment?: string;
}
