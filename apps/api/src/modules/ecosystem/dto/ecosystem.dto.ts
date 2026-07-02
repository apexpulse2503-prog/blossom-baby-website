import { Type } from 'class-transformer';
import {
  ArrayMaxSize,
  IsArray,
  IsBoolean,
  IsDateString,
  IsEmail,
  IsEnum,
  IsInt,
  IsNumber,
  IsObject,
  IsOptional,
  IsString,
  IsUUID,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import {
  AppointmentType,
  ChildRecordType,
  CommunityVisibility,
  FamilyMemberRole,
  FamilyPermissionLevel,
  MarketplaceListingType,
  PaymentProvider,
  SubscriptionTier,
} from '@prisma/client';

export class PageQueryDto {
  @Type(() => Number) @IsOptional() @IsInt() @Min(1) page = 1;
  @Type(() => Number) @IsOptional() @IsInt() @Min(1) @Max(100) pageSize = 20;
  @IsOptional() @IsString() country?: string;
  @IsOptional() @IsString() language?: string;
}

export class CreateFamilyDto {
  @IsString() @MaxLength(200) name!: string;
  @IsOptional() @IsString() country?: string;
  @IsOptional() @IsString() language?: string;
  @IsOptional() @IsString() timezone?: string;
  @IsOptional() @IsObject() settings?: Record<string, unknown>;
}

export class InviteFamilyMemberDto {
  @IsUUID() userId!: string;
  @IsEnum(FamilyMemberRole) role!: FamilyMemberRole;
  @IsOptional() @IsEnum(FamilyPermissionLevel) permission?: FamilyPermissionLevel;
  @IsOptional() @IsString() @MaxLength(160) displayName?: string;
}

export class CreateFamilyInvitationDto {
  @IsOptional() @IsEmail() email?: string;
  @IsOptional() @IsString() phone?: string;
  @IsOptional() @IsUUID() targetUserId?: string;
  @IsEnum(FamilyMemberRole) role!: FamilyMemberRole;
  @IsOptional() @IsEnum(FamilyPermissionLevel) permission?: FamilyPermissionLevel;
}

export class ChangeFamilyMemberDto {
  @IsOptional() @IsEnum(FamilyMemberRole) role?: FamilyMemberRole;
  @IsOptional() @IsEnum(FamilyPermissionLevel) permission?: FamilyPermissionLevel;
}

export class CreatePregnancyDto {
  @IsOptional() @IsDateString() dueDate?: string;
  @IsOptional() @IsInt() @Min(1) pregnancyNumber?: number;
  @IsOptional() @IsObject() medicalContext?: Record<string, unknown>;
  @IsOptional() @IsObject() preferences?: Record<string, unknown>;
}

export class TimelineEventDto {
  @IsString() @MaxLength(120) eventType!: string;
  @IsString() @MaxLength(240) title!: string;
  @IsOptional() @IsString() description?: string;
  @IsDateString() occurredAt!: string;
  @IsOptional() @IsObject() metadata?: Record<string, unknown>;
}

export class CreateChildDto {
  @IsString() @MaxLength(160) displayName!: string;
  @IsOptional() @IsDateString() birthDate?: string;
  @IsOptional() @IsString() gender?: string;
  @IsOptional() @IsString() avatarUrl?: string;
  @IsOptional() @IsObject() metadata?: Record<string, unknown>;
}

export class CreateChildRecordDto {
  @IsEnum(ChildRecordType) type!: ChildRecordType;
  @IsDateString() occurredAt!: string;
  @IsOptional() @IsString() @MaxLength(240) title?: string;
  @IsObject() value!: Record<string, unknown>;
  @IsOptional() @IsString() source?: string;
  @IsOptional() @IsUUID() assetId?: string;
  @IsOptional() @IsBoolean() private?: boolean;
}

export class CreateCommunityDto {
  @IsString() @MaxLength(200) name!: string;
  @IsString() @MaxLength(180) slug!: string;
  @IsOptional() @IsString() description?: string;
  @IsOptional() @IsEnum(CommunityVisibility) visibility?: CommunityVisibility;
  @IsOptional() @IsString() country?: string;
  @IsOptional() @IsString() language?: string;
  @IsOptional() @IsString() pregnancyStage?: string;
  @IsOptional() @IsString() childAgeSegment?: string;
}

export class CreatePostDto {
  @IsOptional() @IsString() @MaxLength(160) topic?: string;
  @IsOptional() @IsString() @MaxLength(300) title?: string;
  @IsString() content!: string;
  @IsOptional() @IsString() locale?: string;
  @IsOptional() @IsObject() metadata?: Record<string, unknown>;
}

export class CreateCommentDto {
  @IsString() content!: string;
  @IsOptional() @IsUUID() parentId?: string;
}

export class ReportPostDto {
  @IsString() @MaxLength(200) reason!: string;
  @IsOptional() @IsString() details?: string;
}

export class CreateThreadDto {
  @IsOptional() @IsString() @MaxLength(240) title?: string;
  @IsOptional() @IsString() type?: string;
  @IsArray() @ArrayMaxSize(100) @IsUUID('4', { each: true }) participantIds!: string[];
}

export class SendMessageDto {
  @IsString() content!: string;
  @IsOptional() @IsArray() attachments?: Record<string, unknown>[];
}

export class CreateMarketplaceCategoryDto {
  @IsString() @MaxLength(180) name!: string;
  @IsString() @MaxLength(160) slug!: string;
  @IsOptional() @IsUUID() parentId?: string;
  @IsOptional() @IsString() locale?: string;
}

export class CreateMarketplaceListingDto {
  @IsUUID() categoryId!: string;
  @IsOptional() @IsUUID() brandId?: string;
  @IsOptional() @IsUUID() sellerAccountId?: string;
  @IsEnum(MarketplaceListingType) type!: MarketplaceListingType;
  @IsString() @MaxLength(300) name!: string;
  @IsString() @MaxLength(240) slug!: string;
  @IsString() description!: string;
  @IsOptional() @IsNumber() @Min(0) price?: number;
  @IsOptional() @IsString() currency?: string;
  @IsOptional() @IsArray() @IsString({ each: true }) countries?: string[];
  @IsOptional() @IsArray() @IsString({ each: true }) languages?: string[];
  @IsOptional() @IsBoolean() featured?: boolean;
  @IsOptional() @IsBoolean() sponsored?: boolean;
  @IsOptional() @IsString() sponsorLabel?: string;
  @IsOptional() @IsObject() recommendationData?: Record<string, unknown>;
}

export class CreatePlanDto {
  @IsEnum(SubscriptionTier) tier!: SubscriptionTier;
  @IsString() @MaxLength(200) name!: string;
  @IsOptional() @IsString() description?: string;
  @IsOptional() @IsNumber() @Min(0) priceMonthly?: number;
  @IsOptional() @IsNumber() @Min(0) priceAnnual?: number;
  @IsOptional() @IsString() currency?: string;
  @IsOptional() @IsArray() features?: Record<string, unknown>[];
  @IsOptional() @IsObject() regionalPricing?: Record<string, unknown>;
}

export class StartSubscriptionDto {
  @IsUUID() planId!: string;
  @IsOptional() @IsUUID() familyId?: string;
  @IsOptional() @IsEnum(PaymentProvider) provider?: PaymentProvider;
}

export class CreatePaymentDto {
  @IsEnum(PaymentProvider) provider!: PaymentProvider;
  @IsNumber() @Min(0.01) amount!: number;
  @IsOptional() @IsString() currency?: string;
  @IsString() @MaxLength(200) idempotencyKey!: string;
  @IsOptional() @IsUUID() orderId?: string;
  @IsOptional() @IsUUID() subscriptionId?: string;
  @IsOptional() @IsObject() metadata?: Record<string, unknown>;
}

export class CreateAppointmentDto {
  @IsOptional() @IsUUID() familyId?: string;
  @IsOptional() @IsUUID() childId?: string;
  @IsString() @MaxLength(200) providerId!: string;
  @IsEnum(AppointmentType) type!: AppointmentType;
  @IsDateString() startsAt!: string;
  @IsDateString() endsAt!: string;
  @IsString() timezone!: string;
  @IsOptional() @IsString() reason?: string;
  @IsOptional() @IsObject() reminderConfig?: Record<string, unknown>;
}

export class CreateHealthcareSessionDto {
  @IsString() @MaxLength(80) consentVersion!: string;
  @IsOptional() @IsString() secureRoomReference?: string;
  @IsOptional() @IsString() notes?: string;
}

export class CreateReferralDto {
  @IsOptional() @IsString() campaign?: string;
  @IsOptional() @IsString() country?: string;
  @IsOptional() @IsDateString() expiresAt?: string;
}

export class InviteReferralDto {
  @IsOptional() @IsEmail() email?: string;
  @IsOptional() @IsObject() metadata?: Record<string, unknown>;
}

export class CreateAchievementDto {
  @IsString() @MaxLength(160) key!: string;
  @IsString() @MaxLength(200) name!: string;
  @IsOptional() @IsString() description?: string;
  @IsOptional() @IsString() @MaxLength(80) category?: string;
  @IsOptional() @IsObject() criteria?: Record<string, unknown>;
}

export class EcosystemRecommendationQueryDto extends PageQueryDto {
  @IsOptional() @IsUUID() familyId?: string;
  @IsOptional() @IsUUID() childId?: string;
  @IsOptional() @IsUUID() pregnancyId?: string;
}
