import { IsDateString, IsEnum, IsOptional } from 'class-validator';
import { ReportFormat, ReportPeriod } from '@prisma/client';

export class DashboardQueryDto {
  @IsOptional() @IsDateString() from?: string;
  @IsOptional() @IsDateString() to?: string;
}

export class CreateReportDto extends DashboardQueryDto {
  @IsEnum(ReportPeriod) period!: ReportPeriod;
  @IsEnum(ReportFormat) format!: ReportFormat;
}
