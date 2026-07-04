import { BillingInterval, DiscountType, ModerationDecision } from '@prisma/client';
import { Type } from 'class-transformer';
import {
  IsArray, IsDateString, IsEnum, IsInt, IsNumber, IsObject, IsOptional,
  IsString, IsUUID, Max, MaxLength, Min,
} from 'class-validator';

export class CreateAdvertiserCompanyDto {
  @IsUUID() advertiserId!: string;
  @IsString() @MaxLength(240) companyName!: string;
  @IsOptional() @IsString() @MaxLength(240) brandName?: string;
  @IsOptional() @IsString() @MaxLength(2) country?: string;
  @IsOptional() @IsString() @MaxLength(160) industry?: string;
  @IsOptional() @IsString() website?: string;
  @IsString() @MaxLength(320) email!: string;
  @IsOptional() @IsString() @MaxLength(60) phone?: string;
  @IsOptional() @IsObject() billingAddress?: Record<string, unknown>;
  @IsOptional() @IsString() @MaxLength(120) taxNumber?: string;
}

export class UpdateAdvertiserCompanyDto {
  @IsOptional() @IsString() @MaxLength(240) companyName?: string;
  @IsOptional() @IsString() @MaxLength(240) brandName?: string;
  @IsOptional() @IsString() @MaxLength(2) country?: string;
  @IsOptional() @IsString() @MaxLength(160) industry?: string;
  @IsOptional() @IsString() website?: string;
  @IsOptional() @IsString() @MaxLength(320) email?: string;
  @IsOptional() @IsString() @MaxLength(60) phone?: string;
  @IsOptional() @IsObject() billingAddress?: Record<string, unknown>;
  @IsOptional() @IsString() @MaxLength(120) taxNumber?: string;
}

export class CreateCampaignGroupDto {
  @IsUUID() advertiserId!: string;
  @IsString() @MaxLength(240) name!: string;
  @IsOptional() @IsString() description?: string;
}

export class CreateAdSlotDto {
  @IsOptional() @IsUUID() placementId?: string;
  @IsString() @MaxLength(200) key!: string;
  @IsString() @MaxLength(80) placementType!: string;
  @IsOptional() @IsString() @MaxLength(40) surface?: string;
  @IsOptional() @IsObject() dimensions?: Record<string, unknown>;
}

export class TrackAdEventDto {
  @IsUUID() campaignId!: string;
  @IsOptional() @IsUUID() userId?: string;
  @IsOptional() @IsString() @MaxLength(128) anonymousId?: string;
  @IsOptional() @IsString() @MaxLength(2) country?: string;
  @IsOptional() @IsString() @MaxLength(16) language?: string;
  @IsOptional() @IsString() @MaxLength(80) device?: string;
  @IsOptional() @IsString() @MaxLength(200) placement?: string;
  @IsOptional() @IsDateString() occurredAt?: string;
  @IsOptional() @IsNumber() @Min(0) value?: number;
  @IsOptional() @IsString() @MaxLength(3) currency?: string;
  @IsOptional() @IsInt() @Min(0) durationMs?: number;
}

export class BatchTrackAdEventDto {
  @IsArray() @Type(() => TrackAdEventDto) events!: TrackAdEventDto[];
}

export class CreatePricingPlanDto {
  @IsString() @MaxLength(120) code!: string;
  @IsString() @MaxLength(200) name!: string;
  @IsNumber() @Min(0) price!: number;
  @IsOptional() @IsString() @MaxLength(3) currency?: string;
  @IsOptional() @IsEnum(BillingInterval) interval?: BillingInterval;
  @IsOptional() @IsString() description?: string;
  @IsOptional() @IsArray() features?: unknown[];
}

export class CreateInvoiceDto {
  @IsUUID() userId!: string;
  @IsOptional() @IsUUID() advertiserId?: string;
  @IsOptional() @IsUUID() subscriptionId?: string;
  @IsString() @MaxLength(3) currency!: string;
  @IsOptional() @IsDateString() dueAt?: string;
  @IsArray() items!: Array<{ description: string; quantity?: number; unitPrice: number; metadata?: Record<string, unknown> }>;
}

export class CreatePaymentSessionDto {
  @IsOptional() @IsUUID() invoiceId?: string;
  @IsOptional() @IsUUID() paymentMethodId?: string;
  @IsOptional() @IsUUID() userId?: string;
  @IsString() @MaxLength(80) provider!: string;
  @IsNumber() @Min(0) amount!: number;
  @IsOptional() @IsString() @MaxLength(3) currency?: string;
  @IsOptional() @IsObject() metadata?: Record<string, unknown>;
}

export class CreateRefundDto {
  @IsOptional() @IsUUID() paymentSessionId?: string;
  @IsOptional() @IsUUID() invoiceId?: string;
  @IsNumber() @Min(0.01) amount!: number;
  @IsOptional() @IsString() @MaxLength(3) currency?: string;
  @IsOptional() @IsString() reason?: string;
}

export class CreateOfferDto {
  @IsOptional() @IsUUID() subscriptionPlanId?: string;
  @IsOptional() @IsUUID() pricingPlanId?: string;
  @IsString() @MaxLength(160) code!: string;
  @IsEnum(BillingInterval) interval!: BillingInterval;
  @IsNumber() @Min(0) price!: number;
  @IsOptional() @IsString() @MaxLength(3) currency?: string;
  @IsOptional() @IsInt() @Min(0) @Max(365) trialDays?: number;
}

export class CreatePromotionDto {
  @IsString() @MaxLength(80) code!: string;
  @IsEnum(DiscountType) type!: DiscountType;
  @IsNumber() @Min(0) value!: number;
  @IsOptional() @IsString() @MaxLength(3) currency?: string;
  @IsOptional() @IsDateString() startsAt?: string;
  @IsOptional() @IsDateString() endsAt?: string;
  @IsOptional() @IsInt() @Min(1) maxRedemptions?: number;
}

export class ReviewCampaignDto {
  @IsEnum(ModerationDecision) decision!: ModerationDecision;
  @IsOptional() @IsString() notes?: string;
}

export class CreateAIRecommendationDto {
  @IsOptional() @IsUUID() advertiserId?: string;
  @IsOptional() @IsUUID() campaignId?: string;
  @IsString() @MaxLength(100) type!: string;
  @IsObject() recommendation!: Record<string, unknown>;
  @IsOptional() @IsNumber() @Min(0) @Max(1) confidence?: number;
}
