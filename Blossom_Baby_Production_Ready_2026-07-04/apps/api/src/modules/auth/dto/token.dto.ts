import { ApiProperty } from '@nestjs/swagger';
import { IsString, MinLength } from 'class-validator';

export class TokenDto {
  @ApiProperty()
  @IsString()
  @MinLength(40)
  token!: string;
}
