CREATE TYPE "CommercialStatus" AS ENUM ('PENDING', 'VERIFIED', 'REJECTED', 'BLOCKED', 'SUSPENDED');

-- CreateEnum
CREATE TYPE "CommercialCampaignStatus" AS ENUM ('DRAFT', 'PENDING_REVIEW', 'APPROVED', 'ACTIVE', 'PAUSED', 'FINISHED', 'REJECTED');

-- CreateEnum
CREATE TYPE "BillingInterval" AS ENUM ('MONTHLY', 'QUARTERLY', 'YEARLY', 'LIFETIME');

-- CreateEnum
CREATE TYPE "BillingRecordStatus" AS ENUM ('DRAFT', 'PENDING', 'PAID', 'FAILED', 'REFUNDED', 'CANCELLED');

-- CreateEnum
CREATE TYPE "DiscountType" AS ENUM ('PERCENTAGE', 'FIXED_AMOUNT', 'FREE_TRIAL');

-- CreateEnum
CREATE TYPE "ModerationDecision" AS ENUM ('APPROVED', 'REJECTED', 'CHANGES_REQUESTED', 'SUSPENDED', 'BLOCKED');

-- Commercial platform tables are intentionally independent from legacy tables;
-- their foreign-key identifiers are validated by application workflows and can
-- remain compatible with the pre-existing additive schema.

CREATE TABLE "advertiser_companies" (
    "id" UUID NOT NULL,
    "advertiser_id" UUID NOT NULL,
    "company_name" VARCHAR(240) NOT NULL,
    "brand_name" VARCHAR(240),
    "country" VARCHAR(2),
    "industry" VARCHAR(160),
    "website" TEXT,
    "email" VARCHAR(320) NOT NULL,
    "phone" VARCHAR(60),
    "billing_address" JSONB NOT NULL DEFAULT '{}',
    "tax_number" VARCHAR(120),
    "status" "CommercialStatus" NOT NULL DEFAULT 'PENDING',
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "advertiser_companies_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "advertiser_settings" (
    "id" UUID NOT NULL,
    "advertiser_id" UUID NOT NULL,
    "settings" JSONB NOT NULL DEFAULT '{}',
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "advertiser_settings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "advertiser_verifications" (
    "id" UUID NOT NULL,
    "advertiser_id" UUID NOT NULL,
    "status" "CommercialStatus" NOT NULL DEFAULT 'PENDING',
    "provider" VARCHAR(120),
    "reference" VARCHAR(240),
    "metadata" JSONB NOT NULL DEFAULT '{}',
    "verified_at" TIMESTAMPTZ(6),
    "reviewed_by" UUID,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "advertiser_verifications_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "advertiser_documents" (
    "id" UUID NOT NULL,
    "advertiser_id" UUID NOT NULL,
    "type" VARCHAR(100) NOT NULL,
    "file_url" TEXT NOT NULL,
    "status" VARCHAR(40) NOT NULL DEFAULT 'pending',
    "metadata" JSONB NOT NULL DEFAULT '{}',
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "advertiser_documents_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "campaign_groups" (
    "id" UUID NOT NULL,
    "advertiser_id" UUID NOT NULL,
    "name" VARCHAR(240) NOT NULL,
    "description" TEXT,
    "status" VARCHAR(40) NOT NULL DEFAULT 'active',
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "campaign_groups_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "campaign_budgets" (
    "id" UUID NOT NULL,
    "campaign_id" UUID NOT NULL,
    "total" DECIMAL(18,2) NOT NULL,
    "spent" DECIMAL(18,4) NOT NULL DEFAULT 0,
    "daily_limit" DECIMAL(18,2),
    "bid_amount" DECIMAL(18,4),
    "currency" VARCHAR(3) NOT NULL DEFAULT 'USD',
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "campaign_budgets_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "campaign_targeting" (
    "id" UUID NOT NULL,
    "campaign_id" UUID NOT NULL,
    "criteria" JSONB NOT NULL DEFAULT '{}',
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "campaign_targeting_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "campaign_statistics" (
    "id" UUID NOT NULL,
    "campaign_id" UUID NOT NULL,
    "date" DATE NOT NULL,
    "impressions" BIGINT NOT NULL DEFAULT 0,
    "clicks" BIGINT NOT NULL DEFAULT 0,
    "views" BIGINT NOT NULL DEFAULT 0,
    "conversions" BIGINT NOT NULL DEFAULT 0,
    "reach" BIGINT NOT NULL DEFAULT 0,
    "frequency" DECIMAL(14,4) NOT NULL DEFAULT 0,
    "spend" DECIMAL(18,4) NOT NULL DEFAULT 0,
    "revenue" DECIMAL(18,4) NOT NULL DEFAULT 0,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "campaign_statistics_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ad_slots" (
    "id" UUID NOT NULL,
    "placement_id" UUID,
    "key" VARCHAR(200) NOT NULL,
    "placement_type" VARCHAR(80) NOT NULL,
    "surface" VARCHAR(40) NOT NULL DEFAULT 'website',
    "dimensions" JSONB NOT NULL DEFAULT '{}',
    "active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "ad_slots_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ad_inventory" (
    "id" UUID NOT NULL,
    "ad_slot_id" UUID NOT NULL,
    "date" DATE NOT NULL,
    "available" BIGINT NOT NULL DEFAULT 0,
    "reserved" BIGINT NOT NULL DEFAULT 0,
    "delivered" BIGINT NOT NULL DEFAULT 0,
    "rate_card" DECIMAL(18,4),
    "currency" VARCHAR(3) NOT NULL DEFAULT 'USD',
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ad_inventory_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "audience_segments" (
    "id" UUID NOT NULL,
    "name" VARCHAR(200) NOT NULL,
    "slug" VARCHAR(200) NOT NULL,
    "description" TEXT,
    "criteria" JSONB NOT NULL DEFAULT '{}',
    "estimated_reach" BIGINT NOT NULL DEFAULT 0,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "audience_segments_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "campaign_targets" (
    "id" UUID NOT NULL,
    "campaign_id" UUID NOT NULL,
    "segment_id" UUID,
    "target_type" VARCHAR(80) NOT NULL,
    "operator" VARCHAR(20) NOT NULL DEFAULT 'include',
    "value" JSONB NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "campaign_targets_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "geo_targets" (
    "id" UUID NOT NULL,
    "campaign_id" UUID NOT NULL,
    "country" VARCHAR(2),
    "region" VARCHAR(120),
    "city" VARCHAR(160),
    "postal_codes" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "excluded" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "geo_targets_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "language_targets" (
    "id" UUID NOT NULL,
    "campaign_id" UUID NOT NULL,
    "language" VARCHAR(16) NOT NULL,
    "excluded" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "language_targets_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "behavior_targets" (
    "id" UUID NOT NULL,
    "campaign_id" UUID NOT NULL,
    "type" VARCHAR(100) NOT NULL,
    "criteria" JSONB NOT NULL DEFAULT '{}',
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "behavior_targets_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ad_impressions" (
    "id" UUID NOT NULL,
    "campaign_id" UUID NOT NULL,
    "user_id" UUID,
    "anonymous_id" VARCHAR(128),
    "country" VARCHAR(2),
    "language" VARCHAR(16),
    "device" VARCHAR(80),
    "placement" VARCHAR(200),
    "occurred_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ad_impressions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ad_clicks" (
    "id" UUID NOT NULL,
    "campaign_id" UUID NOT NULL,
    "user_id" UUID,
    "anonymous_id" VARCHAR(128),
    "country" VARCHAR(2),
    "language" VARCHAR(16),
    "device" VARCHAR(80),
    "placement" VARCHAR(200),
    "occurred_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ad_clicks_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ad_views" (
    "id" UUID NOT NULL,
    "campaign_id" UUID NOT NULL,
    "user_id" UUID,
    "anonymous_id" VARCHAR(128),
    "country" VARCHAR(2),
    "language" VARCHAR(16),
    "device" VARCHAR(80),
    "placement" VARCHAR(200),
    "duration_ms" INTEGER,
    "occurred_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ad_views_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ad_conversions" (
    "id" UUID NOT NULL,
    "campaign_id" UUID NOT NULL,
    "user_id" UUID,
    "anonymous_id" VARCHAR(128),
    "country" VARCHAR(2),
    "language" VARCHAR(16),
    "device" VARCHAR(80),
    "placement" VARCHAR(200),
    "value" DECIMAL(18,4),
    "currency" VARCHAR(3),
    "occurred_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ad_conversions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "campaign_analytics" (
    "id" UUID NOT NULL,
    "campaign_id" UUID NOT NULL,
    "date" DATE NOT NULL,
    "impressions" BIGINT NOT NULL DEFAULT 0,
    "clicks" BIGINT NOT NULL DEFAULT 0,
    "conversions" BIGINT NOT NULL DEFAULT 0,
    "cost" DECIMAL(18,4) NOT NULL DEFAULT 0,
    "revenue" DECIMAL(18,4) NOT NULL DEFAULT 0,
    "profit" DECIMAL(18,4) NOT NULL DEFAULT 0,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "campaign_analytics_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "revenue_analytics" (
    "id" UUID NOT NULL,
    "date" DATE NOT NULL,
    "country" VARCHAR(2),
    "currency" VARCHAR(3) NOT NULL DEFAULT 'USD',
    "revenue" DECIMAL(18,4) NOT NULL DEFAULT 0,
    "cost" DECIMAL(18,4) NOT NULL DEFAULT 0,
    "profit" DECIMAL(18,4) NOT NULL DEFAULT 0,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "revenue_analytics_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "advertiser_analytics" (
    "id" UUID NOT NULL,
    "advertiser_id" UUID NOT NULL,
    "date" DATE NOT NULL,
    "spend" DECIMAL(18,4) NOT NULL DEFAULT 0,
    "revenue" DECIMAL(18,4) NOT NULL DEFAULT 0,
    "impressions" BIGINT NOT NULL DEFAULT 0,
    "clicks" BIGINT NOT NULL DEFAULT 0,
    "conversions" BIGINT NOT NULL DEFAULT 0,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "advertiser_analytics_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "placement_analytics" (
    "id" UUID NOT NULL,
    "placement" VARCHAR(200) NOT NULL,
    "date" DATE NOT NULL,
    "impressions" BIGINT NOT NULL DEFAULT 0,
    "clicks" BIGINT NOT NULL DEFAULT 0,
    "revenue" DECIMAL(18,4) NOT NULL DEFAULT 0,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "placement_analytics_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "pricing_plans" (
    "id" UUID NOT NULL,
    "code" VARCHAR(120) NOT NULL,
    "name" VARCHAR(200) NOT NULL,
    "description" TEXT,
    "price" DECIMAL(18,2) NOT NULL,
    "currency" VARCHAR(3) NOT NULL DEFAULT 'USD',
    "interval" "BillingInterval" NOT NULL DEFAULT 'MONTHLY',
    "features" JSONB NOT NULL DEFAULT '[]',
    "active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "pricing_plans_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "pricing_regions" (
    "id" UUID NOT NULL,
    "code" VARCHAR(80) NOT NULL,
    "name" VARCHAR(160) NOT NULL,
    "countries" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "currency" VARCHAR(3) NOT NULL,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "pricing_regions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "pricing_rules" (
    "id" UUID NOT NULL,
    "pricing_plan_id" UUID,
    "region_code" VARCHAR(80),
    "rule_type" VARCHAR(80) NOT NULL,
    "adjustment" DECIMAL(18,4),
    "configuration" JSONB NOT NULL DEFAULT '{}',
    "active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "pricing_rules_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "billing_profiles" (
    "id" UUID NOT NULL,
    "advertiser_id" UUID,
    "user_id" UUID,
    "legal_name" VARCHAR(240),
    "email" VARCHAR(320) NOT NULL,
    "address" JSONB NOT NULL DEFAULT '{}',
    "tax_number" VARCHAR(120),
    "country" VARCHAR(2),
    "currency" VARCHAR(3) NOT NULL DEFAULT 'USD',
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "billing_profiles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "invoice_items" (
    "id" UUID NOT NULL,
    "invoice_id" UUID NOT NULL,
    "description" VARCHAR(300) NOT NULL,
    "quantity" INTEGER NOT NULL DEFAULT 1,
    "unit_price" DECIMAL(18,4) NOT NULL,
    "amount" DECIMAL(18,2) NOT NULL,
    "metadata" JSONB NOT NULL DEFAULT '{}',
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "invoice_items_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "billing_transactions" (
    "id" UUID NOT NULL,
    "invoice_id" UUID,
    "advertiser_id" UUID,
    "type" VARCHAR(80) NOT NULL,
    "status" "BillingRecordStatus" NOT NULL DEFAULT 'PENDING',
    "amount" DECIMAL(18,2) NOT NULL,
    "currency" VARCHAR(3) NOT NULL DEFAULT 'USD',
    "reference" VARCHAR(240),
    "metadata" JSONB NOT NULL DEFAULT '{}',
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "billing_transactions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "payment_provider_configs" (
    "id" UUID NOT NULL,
    "provider" VARCHAR(80) NOT NULL,
    "enabled" BOOLEAN NOT NULL DEFAULT false,
    "configuration" JSONB NOT NULL DEFAULT '{}',
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "payment_provider_configs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "payment_methods" (
    "id" UUID NOT NULL,
    "user_id" UUID,
    "advertiser_id" UUID,
    "provider" VARCHAR(80) NOT NULL,
    "type" VARCHAR(80) NOT NULL,
    "token" VARCHAR(300),
    "details" JSONB NOT NULL DEFAULT '{}',
    "is_default" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "payment_methods_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "payment_sessions" (
    "id" UUID NOT NULL,
    "payment_method_id" UUID,
    "invoice_id" UUID,
    "user_id" UUID,
    "provider" VARCHAR(80) NOT NULL,
    "provider_session_id" VARCHAR(240),
    "status" "BillingRecordStatus" NOT NULL DEFAULT 'PENDING',
    "amount" DECIMAL(18,2) NOT NULL,
    "currency" VARCHAR(3) NOT NULL DEFAULT 'USD',
    "expires_at" TIMESTAMPTZ(6),
    "metadata" JSONB NOT NULL DEFAULT '{}',
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "payment_sessions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "payment_attempts" (
    "id" UUID NOT NULL,
    "payment_session_id" UUID NOT NULL,
    "provider" VARCHAR(80) NOT NULL,
    "status" "BillingRecordStatus" NOT NULL DEFAULT 'PENDING',
    "error_code" VARCHAR(120),
    "error_message" TEXT,
    "provider_reference" VARCHAR(240),
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "payment_attempts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "payment_history" (
    "id" UUID NOT NULL,
    "payment_session_id" UUID,
    "event_type" VARCHAR(120) NOT NULL,
    "payload" JSONB NOT NULL DEFAULT '{}',
    "occurred_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "payment_history_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "refunds" (
    "id" UUID NOT NULL,
    "payment_session_id" UUID,
    "invoice_id" UUID,
    "amount" DECIMAL(18,2) NOT NULL,
    "currency" VARCHAR(3) NOT NULL DEFAULT 'USD',
    "status" "BillingRecordStatus" NOT NULL DEFAULT 'PENDING',
    "reason" TEXT,
    "provider_reference" VARCHAR(240),
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "refunds_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "subscription_features" (
    "id" UUID NOT NULL,
    "key" VARCHAR(160) NOT NULL,
    "name" VARCHAR(200) NOT NULL,
    "description" TEXT,
    "configuration" JSONB NOT NULL DEFAULT '{}',
    "active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "subscription_features_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "subscription_offers" (
    "id" UUID NOT NULL,
    "subscription_plan_id" UUID,
    "pricing_plan_id" UUID,
    "code" VARCHAR(160) NOT NULL,
    "interval" "BillingInterval" NOT NULL,
    "price" DECIMAL(18,2) NOT NULL,
    "currency" VARCHAR(3) NOT NULL DEFAULT 'USD',
    "trial_days" INTEGER NOT NULL DEFAULT 0,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "metadata" JSONB NOT NULL DEFAULT '{}',
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "subscription_offers_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "subscription_usage" (
    "id" UUID NOT NULL,
    "subscription_id" UUID NOT NULL,
    "feature_key" VARCHAR(160) NOT NULL,
    "period_start" DATE NOT NULL,
    "period_end" DATE NOT NULL,
    "used" DECIMAL(18,4) NOT NULL DEFAULT 0,
    "limit" DECIMAL(18,4),
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "subscription_usage_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "promo_codes" (
    "id" UUID NOT NULL,
    "code" VARCHAR(80) NOT NULL,
    "type" "DiscountType" NOT NULL,
    "value" DECIMAL(18,4) NOT NULL,
    "currency" VARCHAR(3),
    "starts_at" TIMESTAMPTZ(6),
    "ends_at" TIMESTAMPTZ(6),
    "max_redemptions" INTEGER,
    "redemptions" INTEGER NOT NULL DEFAULT 0,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "metadata" JSONB NOT NULL DEFAULT '{}',
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "promo_codes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "coupons" (
    "id" UUID NOT NULL,
    "promo_code_id" UUID NOT NULL,
    "user_id" UUID,
    "advertiser_id" UUID,
    "redeemed_at" TIMESTAMPTZ(6),
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "coupons_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "discount_campaigns" (
    "id" UUID NOT NULL,
    "name" VARCHAR(200) NOT NULL,
    "type" "DiscountType" NOT NULL,
    "value" DECIMAL(18,4) NOT NULL,
    "starts_at" TIMESTAMPTZ(6),
    "ends_at" TIMESTAMPTZ(6),
    "configuration" JSONB NOT NULL DEFAULT '{}',
    "active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "discount_campaigns_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "referral_programs" (
    "id" UUID NOT NULL,
    "code" VARCHAR(80) NOT NULL,
    "name" VARCHAR(200) NOT NULL,
    "reward_config" JSONB NOT NULL DEFAULT '{}',
    "active" BOOLEAN NOT NULL DEFAULT true,
    "starts_at" TIMESTAMPTZ(6),
    "ends_at" TIMESTAMPTZ(6),
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "referral_programs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "commercial_notifications" (
    "id" UUID NOT NULL,
    "recipient_id" UUID,
    "advertiser_id" UUID,
    "category" VARCHAR(80) NOT NULL,
    "event_type" VARCHAR(120) NOT NULL,
    "payload" JSONB NOT NULL DEFAULT '{}',
    "delivered_at" TIMESTAMPTZ(6),
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "commercial_notifications_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "campaign_reviews" (
    "id" UUID NOT NULL,
    "campaign_id" UUID NOT NULL,
    "reviewer_id" UUID,
    "decision" "ModerationDecision" NOT NULL,
    "notes" TEXT,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "campaign_reviews_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "advertiser_reviews" (
    "id" UUID NOT NULL,
    "advertiser_id" UUID NOT NULL,
    "reviewer_id" UUID,
    "decision" "ModerationDecision" NOT NULL,
    "notes" TEXT,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "advertiser_reviews_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "moderation_queue_items" (
    "id" UUID NOT NULL,
    "subject_type" VARCHAR(80) NOT NULL,
    "subject_id" UUID NOT NULL,
    "status" VARCHAR(40) NOT NULL DEFAULT 'pending',
    "priority" INTEGER NOT NULL DEFAULT 0,
    "assigned_to" UUID,
    "metadata" JSONB NOT NULL DEFAULT '{}',
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "moderation_queue_items_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ai_advertising_recommendations" (
    "id" UUID NOT NULL,
    "advertiser_id" UUID,
    "campaign_id" UUID,
    "type" VARCHAR(100) NOT NULL,
    "recommendation" JSONB NOT NULL DEFAULT '{}',
    "confidence" DECIMAL(5,4),
    "status" VARCHAR(40) NOT NULL DEFAULT 'draft',
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "ai_advertising_recommendations_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "advertiser_companies_advertiser_id_key" ON "advertiser_companies"("advertiser_id");

-- CreateIndex
CREATE INDEX "advertiser_companies_country_status_idx" ON "advertiser_companies"("country", "status");

-- CreateIndex
CREATE INDEX "advertiser_companies_email_idx" ON "advertiser_companies"("email");

-- CreateIndex
CREATE UNIQUE INDEX "advertiser_settings_advertiser_id_key" ON "advertiser_settings"("advertiser_id");

-- CreateIndex
CREATE INDEX "advertiser_verifications_advertiser_id_status_created_at_idx" ON "advertiser_verifications"("advertiser_id", "status", "created_at");

-- CreateIndex
CREATE INDEX "advertiser_documents_advertiser_id_type_status_idx" ON "advertiser_documents"("advertiser_id", "type", "status");

-- CreateIndex
CREATE INDEX "campaign_groups_advertiser_id_status_created_at_idx" ON "campaign_groups"("advertiser_id", "status", "created_at");

-- CreateIndex
CREATE UNIQUE INDEX "campaign_budgets_campaign_id_key" ON "campaign_budgets"("campaign_id");

-- CreateIndex
CREATE INDEX "campaign_budgets_campaign_id_idx" ON "campaign_budgets"("campaign_id");

-- CreateIndex
CREATE UNIQUE INDEX "campaign_targeting_campaign_id_key" ON "campaign_targeting"("campaign_id");

-- CreateIndex
CREATE INDEX "campaign_statistics_date_idx" ON "campaign_statistics"("date");

-- CreateIndex
CREATE UNIQUE INDEX "campaign_statistics_campaign_id_date_key" ON "campaign_statistics"("campaign_id", "date");

-- CreateIndex
CREATE UNIQUE INDEX "ad_slots_key_key" ON "ad_slots"("key");

-- CreateIndex
CREATE INDEX "ad_slots_surface_active_idx" ON "ad_slots"("surface", "active");

-- CreateIndex
CREATE INDEX "ad_inventory_date_idx" ON "ad_inventory"("date");

-- CreateIndex
CREATE UNIQUE INDEX "ad_inventory_ad_slot_id_date_key" ON "ad_inventory"("ad_slot_id", "date");

-- CreateIndex
CREATE UNIQUE INDEX "audience_segments_slug_key" ON "audience_segments"("slug");

-- CreateIndex
CREATE INDEX "audience_segments_active_created_at_idx" ON "audience_segments"("active", "created_at");

-- CreateIndex
CREATE INDEX "campaign_targets_campaign_id_target_type_idx" ON "campaign_targets"("campaign_id", "target_type");

-- CreateIndex
CREATE INDEX "campaign_targets_segment_id_idx" ON "campaign_targets"("segment_id");

-- CreateIndex
CREATE INDEX "geo_targets_campaign_id_country_idx" ON "geo_targets"("campaign_id", "country");

-- CreateIndex
CREATE UNIQUE INDEX "language_targets_campaign_id_language_key" ON "language_targets"("campaign_id", "language");

-- CreateIndex
CREATE INDEX "behavior_targets_campaign_id_type_idx" ON "behavior_targets"("campaign_id", "type");

-- CreateIndex
CREATE INDEX "ad_impressions_campaign_id_occurred_at_idx" ON "ad_impressions"("campaign_id", "occurred_at");

-- CreateIndex
CREATE INDEX "ad_impressions_placement_occurred_at_idx" ON "ad_impressions"("placement", "occurred_at");

-- CreateIndex
CREATE INDEX "ad_clicks_campaign_id_occurred_at_idx" ON "ad_clicks"("campaign_id", "occurred_at");

-- CreateIndex
CREATE INDEX "ad_clicks_placement_occurred_at_idx" ON "ad_clicks"("placement", "occurred_at");

-- CreateIndex
CREATE INDEX "ad_views_campaign_id_occurred_at_idx" ON "ad_views"("campaign_id", "occurred_at");

-- CreateIndex
CREATE INDEX "ad_conversions_campaign_id_occurred_at_idx" ON "ad_conversions"("campaign_id", "occurred_at");

-- CreateIndex
CREATE UNIQUE INDEX "campaign_analytics_campaign_id_date_key" ON "campaign_analytics"("campaign_id", "date");

-- CreateIndex
CREATE INDEX "revenue_analytics_date_country_idx" ON "revenue_analytics"("date", "country");

-- CreateIndex
CREATE UNIQUE INDEX "advertiser_analytics_advertiser_id_date_key" ON "advertiser_analytics"("advertiser_id", "date");

-- CreateIndex
CREATE UNIQUE INDEX "placement_analytics_placement_date_key" ON "placement_analytics"("placement", "date");

-- CreateIndex
CREATE UNIQUE INDEX "pricing_plans_code_key" ON "pricing_plans"("code");

-- CreateIndex
CREATE INDEX "pricing_plans_active_interval_idx" ON "pricing_plans"("active", "interval");

-- CreateIndex
CREATE UNIQUE INDEX "pricing_regions_code_key" ON "pricing_regions"("code");

-- CreateIndex
CREATE INDEX "pricing_rules_pricing_plan_id_active_idx" ON "pricing_rules"("pricing_plan_id", "active");

-- CreateIndex
CREATE INDEX "pricing_rules_region_code_active_idx" ON "pricing_rules"("region_code", "active");

-- CreateIndex
CREATE UNIQUE INDEX "billing_profiles_advertiser_id_key" ON "billing_profiles"("advertiser_id");

-- CreateIndex
CREATE UNIQUE INDEX "billing_profiles_user_id_key" ON "billing_profiles"("user_id");

-- CreateIndex
CREATE INDEX "billing_profiles_email_idx" ON "billing_profiles"("email");

-- CreateIndex
CREATE INDEX "invoice_items_invoice_id_idx" ON "invoice_items"("invoice_id");

-- CreateIndex
CREATE INDEX "billing_transactions_invoice_id_created_at_idx" ON "billing_transactions"("invoice_id", "created_at");

-- CreateIndex
CREATE INDEX "billing_transactions_advertiser_id_status_created_at_idx" ON "billing_transactions"("advertiser_id", "status", "created_at");

-- CreateIndex
CREATE UNIQUE INDEX "payment_provider_configs_provider_key" ON "payment_provider_configs"("provider");

-- CreateIndex
CREATE INDEX "payment_methods_user_id_provider_idx" ON "payment_methods"("user_id", "provider");

-- CreateIndex
CREATE INDEX "payment_methods_advertiser_id_provider_idx" ON "payment_methods"("advertiser_id", "provider");

-- CreateIndex
CREATE INDEX "payment_sessions_invoice_id_status_idx" ON "payment_sessions"("invoice_id", "status");

-- CreateIndex
CREATE INDEX "payment_sessions_user_id_created_at_idx" ON "payment_sessions"("user_id", "created_at");

-- CreateIndex
CREATE INDEX "payment_attempts_payment_session_id_created_at_idx" ON "payment_attempts"("payment_session_id", "created_at");

-- CreateIndex
CREATE INDEX "payment_history_payment_session_id_occurred_at_idx" ON "payment_history"("payment_session_id", "occurred_at");

-- CreateIndex
CREATE INDEX "refunds_invoice_id_status_created_at_idx" ON "refunds"("invoice_id", "status", "created_at");

-- CreateIndex
CREATE UNIQUE INDEX "subscription_features_key_key" ON "subscription_features"("key");

-- CreateIndex
CREATE UNIQUE INDEX "subscription_offers_code_key" ON "subscription_offers"("code");

-- CreateIndex
CREATE INDEX "subscription_offers_subscription_plan_id_active_idx" ON "subscription_offers"("subscription_plan_id", "active");

-- CreateIndex
CREATE INDEX "subscription_offers_pricing_plan_id_active_idx" ON "subscription_offers"("pricing_plan_id", "active");

-- CreateIndex
CREATE UNIQUE INDEX "subscription_usage_subscription_id_feature_key_period_start_key" ON "subscription_usage"("subscription_id", "feature_key", "period_start");

-- CreateIndex
CREATE UNIQUE INDEX "promo_codes_code_key" ON "promo_codes"("code");

-- CreateIndex
CREATE INDEX "promo_codes_active_starts_at_ends_at_idx" ON "promo_codes"("active", "starts_at", "ends_at");

-- CreateIndex
CREATE INDEX "coupons_promo_code_id_redeemed_at_idx" ON "coupons"("promo_code_id", "redeemed_at");

-- CreateIndex
CREATE INDEX "discount_campaigns_active_starts_at_ends_at_idx" ON "discount_campaigns"("active", "starts_at", "ends_at");

-- CreateIndex
CREATE UNIQUE INDEX "referral_programs_code_key" ON "referral_programs"("code");

-- CreateIndex
CREATE INDEX "commercial_notifications_recipient_id_category_created_at_idx" ON "commercial_notifications"("recipient_id", "category", "created_at");

-- CreateIndex
CREATE INDEX "commercial_notifications_advertiser_id_category_created_at_idx" ON "commercial_notifications"("advertiser_id", "category", "created_at");

-- CreateIndex
CREATE INDEX "campaign_reviews_campaign_id_created_at_idx" ON "campaign_reviews"("campaign_id", "created_at");

-- CreateIndex
CREATE INDEX "advertiser_reviews_advertiser_id_created_at_idx" ON "advertiser_reviews"("advertiser_id", "created_at");

-- CreateIndex
CREATE INDEX "moderation_queue_items_status_priority_created_at_idx" ON "moderation_queue_items"("status", "priority", "created_at");

-- CreateIndex
CREATE INDEX "moderation_queue_items_subject_type_subject_id_idx" ON "moderation_queue_items"("subject_type", "subject_id");

-- CreateIndex
CREATE INDEX "ai_advertising_recommendations_advertiser_id_status_created_idx" ON "ai_advertising_recommendations"("advertiser_id", "status", "created_at");

-- CreateIndex
CREATE INDEX "ai_advertising_recommendations_campaign_id_status_idx" ON "ai_advertising_recommendations"("campaign_id", "status");
