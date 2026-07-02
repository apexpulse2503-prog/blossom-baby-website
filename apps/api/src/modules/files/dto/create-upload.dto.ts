import { MediaType } from '@prisma/client';
import { IsEnum, IsInt, IsString, MaxLength, Min } from 'class-validator';

export class CreateUploadDto {
  @IsString() @MaxLength(240) name!: string;
  @IsEnum(MediaType) type!: MediaType;
  @IsString() @MaxLength(200) mimeType!: string;
  @IsInt() @Min(1) size!: number;
}
