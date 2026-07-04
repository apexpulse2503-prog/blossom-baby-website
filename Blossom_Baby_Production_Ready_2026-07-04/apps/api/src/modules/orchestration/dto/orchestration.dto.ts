import { Type } from 'class-transformer';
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
import {
  AutomationStatus,
  CalendarEventType,
  DocumentType,
  HealthRecordType,
  IntegrationProvider,
  TaskStatus,
} from '@prisma/client';

export class CursorQueryDto {
  @IsOptional() @IsDateString() before?: string;
  @Type(() => Number) @IsOptional() @IsInt() @Min(1) @Max(200) limit = 50;
}

export class CreateDocumentDto {
  @IsUUID() familyId!: string;
  @IsOptional() @IsUUID() childId?: string;
  @IsOptional() @IsUUID() pregnancyId?: string;
  @IsEnum(DocumentType) type!: DocumentType;
  @IsString() @MaxLength(300) title!: string;
  @IsOptional() @IsString() description?: string;
  @IsOptional() @IsString() language?: string;
  @IsOptional() @IsString() country?: string;
  @IsUUID() assetId!: string;
  @IsString() @MaxLength(200) mimeType!: string;
  @Type(() => Number) @IsInt() @Min(0) bytes!: number;
  @IsOptional() @IsString() checksum?: string;
  @IsOptional() @IsObject() metadata?: Record<string, unknown>;
}

export class AddDocumentVersionDto {
  @IsUUID() assetId!: string;
  @IsString() @MaxLength(200) mimeType!: string;
  @Type(() => Number) @IsInt() @Min(0) bytes!: number;
  @IsOptional() @IsString() checksum?: string;
}

export class CreateHealthRecordDto {
  @IsUUID() familyId!: string;
  @IsOptional() @IsUUID() childId?: string;
  @IsOptional() @IsUUID() pregnancyId?: string;
  @IsOptional() @IsUUID() subjectUserId?: string;
  @IsEnum(HealthRecordType) type!: HealthRecordType;
  @IsString() @MaxLength(300) title!: string;
  @IsDateString() occurredAt!: string;
  @IsOptional() @IsUUID() providerId?: string;
  @IsOptional() @IsUUID() documentId?: string;
  @IsObject() data!: Record<string, unknown>;
}

export class DirectoryQueryDto {
  @IsOptional() @IsString() q?: string;
  @IsOptional() @IsString() country?: string;
  @IsOptional() @IsString() language?: string;
  @IsOptional() @IsString() specialization?: string;
  @IsOptional() @IsString() type?: string;
  @IsOptional() @IsString() verificationStatus?: string;
  @IsOptional() @IsString() partnershipStatus?: string;
  @Type(() => Number) @IsOptional() @IsInt() @Min(1) @Max(100) limit = 20;
}

export class UpsertDirectoryProfileDto {
  @IsUUID() partnerProfileId!: string;
  @IsString() @MaxLength(220) slug!: string;
  @IsOptional() @IsArray() @IsString({ each: true }) languages?: string[];
  @IsOptional() @IsArray() @IsString({ each: true }) specializations?: string[];
  @IsOptional() @IsArray() @IsString({ each: true }) serviceCountries?: string[];
  @IsOptional() @IsObject() address?: Record<string, unknown>;
  @IsOptional() @IsBoolean() acceptingReferrals?: boolean;
  @IsOptional() @IsBoolean() directoryVisible?: boolean;
  @IsOptional() @IsObject() recommendationData?: Record<string, unknown>;
}

export class CreateHealthcareReferralDto {
  @IsUUID() directoryProfileId!: string;
  @IsUUID() familyId!: string;
  @IsOptional() @IsUUID() childId?: string;
  @IsOptional() @IsUUID() pregnancyId?: string;
  @IsString() @MaxLength(80) type!: string;
  @IsOptional() @IsString() reason?: string;
  @IsOptional() @IsObject() routingData?: Record<string, unknown>;
}

export class CreateCalendarEventDto {
  @IsUUID() familyId!: string;
  @IsOptional() @IsUUID() childId?: string;
  @IsOptional() @IsUUID() appointmentId?: string;
  @IsEnum(CalendarEventType) type!: CalendarEventType;
  @IsString() @MaxLength(300) title!: string;
  @IsOptional() @IsString() description?: string;
  @IsDateString() startsAt!: string;
  @IsOptional() @IsDateString() endsAt?: string;
  @IsString() @MaxLength(100) timezone!: string;
  @IsOptional() @IsString() recurrenceRule?: string;
  @IsOptional() @IsArray() reminderRules?: Record<string, unknown>[];
}

export class CreateTaskDto {
  @IsUUID() familyId!: string;
  @IsOptional() @IsUUID() childId?: string;
  @IsOptional() @IsUUID() pregnancyId?: string;
  @IsString() @MaxLength(300) title!: string;
  @IsOptional() @IsString() description?: string;
  @IsString() @MaxLength(100) category!: string;
  @IsOptional() @IsInt() @Min(0) @Max(10) priority?: number;
  @IsOptional() @IsDateString() dueAt?: string;
  @IsOptional() @IsString() recurrenceRule?: string;
  @IsOptional() @IsUUID() assignedTo?: string;
}

export class UpdateTaskDto {
  @IsOptional() @IsEnum(TaskStatus) status?: TaskStatus;
  @IsOptional() @IsUUID() assignedTo?: string;
  @IsOptional() @IsDateString() dueAt?: string;
}

export class RewardPointsDto {
  @IsUUID() userId!: string;
  @IsInt() points!: number;
  @IsString() @MaxLength(120) source!: string;
  @IsOptional() @IsString() sourceId?: string;
  @IsOptional() @IsObject() metadata?: Record<string, unknown>;
}

export class CreateAutomationDto {
  @IsOptional() @IsUUID() familyId?: string;
  @IsString() @MaxLength(240) name!: string;
  @IsString() @MaxLength(160) trigger!: string;
  @IsOptional() @IsObject() conditions?: Record<string, unknown>;
  @IsArray() actions!: Record<string, unknown>[];
  @IsOptional() @IsString() schedule?: string;
  @IsOptional() @IsEnum(AutomationStatus) status?: AutomationStatus;
}

export class CreateIntegrationDto {
  @IsOptional() @IsUUID() familyId?: string;
  @IsEnum(IntegrationProvider) provider!: IntegrationProvider;
  @IsOptional() @IsString() externalAccountRef?: string;
  @IsOptional() @IsArray() @IsString({ each: true }) scopes?: string[];
  @IsOptional() @IsObject() configuration?: Record<string, unknown>;
}

export class CreateWebhookDto {
  @IsUrl({ require_protocol: true }) url!: string;
  @IsArray() @IsString({ each: true }) eventTypes!: string[];
}

export class PublishDomainEventDto {
  @IsString() @MaxLength(180) eventType!: string;
  @IsString() @MaxLength(120) aggregateType!: string;
  @IsString() @MaxLength(180) aggregateId!: string;
  @IsObject() payload!: Record<string, unknown>;
  @IsOptional() @IsObject() metadata?: Record<string, unknown>;
}
