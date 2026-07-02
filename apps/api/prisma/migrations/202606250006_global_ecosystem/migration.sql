ALTER TYPE "PlatformEventCategory" ADD VALUE IF NOT EXISTS 'MARKETPLACE';
ALTER TYPE "PlatformEventCategory" ADD VALUE IF NOT EXISTS 'FAMILY';
ALTER TYPE "PlatformEventCategory" ADD VALUE IF NOT EXISTS 'COMMUNITY';
ALTER TYPE "PlatformEventCategory" ADD VALUE IF NOT EXISTS 'SUBSCRIPTION';
ALTER TYPE "PlatformEventCategory" ADD VALUE IF NOT EXISTS 'HEALTHCARE';
ALTER TYPE "PlatformEventCategory" ADD VALUE IF NOT EXISTS 'REFERRAL';
ALTER TYPE "RecommendationKind" ADD VALUE IF NOT EXISTS 'PRODUCT';
ALTER TYPE "RecommendationKind" ADD VALUE IF NOT EXISTS 'SERVICE';
ALTER TYPE "RecommendationKind" ADD VALUE IF NOT EXISTS 'COMMUNITY';
ALTER TYPE "RecommendationKind" ADD VALUE IF NOT EXISTS 'HEALTHCARE_PROVIDER';
ALTER TYPE "RecommendationKind" ADD VALUE IF NOT EXISTS 'PREMIUM_FEATURE';

CREATE TYPE "FamilyMemberRole" AS ENUM ('MOTHER','FATHER','PARTNER','GUARDIAN','CAREGIVER');
CREATE TYPE "FamilyPermissionLevel" AS ENUM ('OWNER','ADMIN','EDITOR','VIEWER');
CREATE TYPE "PregnancyStatus" AS ENUM ('ACTIVE','COMPLETED','PAUSED','ARCHIVED');
CREATE TYPE "ChildRecordType" AS ENUM ('GROWTH','HEALTH','VACCINATION','SLEEP','NUTRITION','MILESTONE','DOCUMENT','MEDIA');
CREATE TYPE "CommunityVisibility" AS ENUM ('PUBLIC','PRIVATE','INVITE_ONLY');
CREATE TYPE "ModerationStatus" AS ENUM ('ACTIVE','PENDING_REVIEW','HIDDEN','REMOVED','REJECTED');
CREATE TYPE "MarketplaceListingType" AS ENUM ('PRODUCT','SERVICE','COURSE','INSURANCE','TRAVEL');
CREATE TYPE "MarketplaceListingStatus" AS ENUM ('DRAFT','REVIEW','ACTIVE','PAUSED','ARCHIVED');
CREATE TYPE "CommerceStatus" AS ENUM ('DRAFT','PENDING','CONFIRMED','PAID','FULFILLED','CANCELLED','REFUNDED');
CREATE TYPE "SubscriptionTier" AS ENUM ('FREE','PREMIUM','FAMILY_PREMIUM','HEALTHCARE_PROFESSIONAL','BUSINESS_PARTNER','ADVERTISER','ENTERPRISE');
CREATE TYPE "SubscriptionStatus" AS ENUM ('TRIALING','ACTIVE','PAST_DUE','PAUSED','CANCELLED','EXPIRED');
CREATE TYPE "PaymentProvider" AS ENUM ('STRIPE','PAYPAL','APPLE_PAY','GOOGLE_PAY','REGIONAL','MANUAL');
CREATE TYPE "PaymentStatus" AS ENUM ('CREATED','REQUIRES_ACTION','PROCESSING','SUCCEEDED','FAILED','CANCELLED','REFUNDED');
CREATE TYPE "AppointmentStatus" AS ENUM ('REQUESTED','CONFIRMED','COMPLETED','CANCELLED','NO_SHOW');
CREATE TYPE "AppointmentType" AS ENUM ('CLINIC','DOCTOR','TELEMEDICINE');
CREATE TYPE "ReferralStatus" AS ENUM ('CREATED','CLICKED','REGISTERED','QUALIFIED','REWARDED','EXPIRED');

CREATE TABLE "region_configurations" (
  "country_code" VARCHAR(2) PRIMARY KEY,
  "name" VARCHAR(160) NOT NULL,
  "default_language" VARCHAR(16) NOT NULL,
  "languages" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "currency" VARCHAR(3) NOT NULL,
  "timezone" VARCHAR(100),
  "payment_providers" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "content_rules" JSONB NOT NULL DEFAULT '{}',
  "advertising_rules" JSONB NOT NULL DEFAULT '{}',
  "partnership_rules" JSONB NOT NULL DEFAULT '{}',
  "active" BOOLEAN NOT NULL DEFAULT true,
  "updated_at" TIMESTAMPTZ(6) NOT NULL
);
CREATE INDEX "region_configurations_active_default_language_idx" ON "region_configurations"("active","default_language");

CREATE TABLE "families" (
  "id" UUID PRIMARY KEY,
  "name" VARCHAR(200) NOT NULL,
  "country" VARCHAR(2),
  "language" VARCHAR(16) NOT NULL DEFAULT 'en',
  "timezone" VARCHAR(100),
  "settings" JSONB NOT NULL DEFAULT '{}',
  "notification_settings" JSONB NOT NULL DEFAULT '{}',
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL
);
CREATE INDEX "families_country_language_idx" ON "families"("country","language");

CREATE TABLE "family_members" (
  "id" UUID PRIMARY KEY,
  "family_id" UUID NOT NULL REFERENCES "families"("id") ON DELETE CASCADE,
  "user_id" UUID NOT NULL,
  "role" "FamilyMemberRole" NOT NULL,
  "permission" "FamilyPermissionLevel" NOT NULL DEFAULT 'VIEWER',
  "display_name" VARCHAR(160),
  "invited_by" UUID,
  "joined_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE UNIQUE INDEX "family_members_family_id_user_id_key" ON "family_members"("family_id","user_id");
CREATE INDEX "family_members_user_id_joined_at_idx" ON "family_members"("user_id","joined_at");

CREATE TABLE "pregnancy_profiles" (
  "id" UUID PRIMARY KEY,
  "family_id" UUID NOT NULL REFERENCES "families"("id") ON DELETE CASCADE,
  "parent_user_id" UUID,
  "due_date" DATE,
  "pregnancy_number" INTEGER,
  "status" "PregnancyStatus" NOT NULL DEFAULT 'ACTIVE',
  "medical_context" JSONB NOT NULL DEFAULT '{}',
  "preferences" JSONB NOT NULL DEFAULT '{}',
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL
);
CREATE INDEX "pregnancy_profiles_family_id_status_idx" ON "pregnancy_profiles"("family_id","status");
CREATE INDEX "pregnancy_profiles_due_date_idx" ON "pregnancy_profiles"("due_date");

CREATE TABLE "child_profiles" (
  "id" UUID PRIMARY KEY,
  "family_id" UUID NOT NULL REFERENCES "families"("id") ON DELETE CASCADE,
  "display_name" VARCHAR(160) NOT NULL,
  "birth_date" DATE,
  "gender" VARCHAR(40),
  "avatar_url" TEXT,
  "metadata" JSONB NOT NULL DEFAULT '{}',
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL
);
CREATE INDEX "child_profiles_family_id_birth_date_idx" ON "child_profiles"("family_id","birth_date");

CREATE TABLE "child_records" (
  "id" UUID PRIMARY KEY,
  "child_id" UUID NOT NULL REFERENCES "child_profiles"("id") ON DELETE CASCADE,
  "type" "ChildRecordType" NOT NULL,
  "occurred_at" TIMESTAMPTZ(6) NOT NULL,
  "title" VARCHAR(240),
  "value" JSONB NOT NULL,
  "source" VARCHAR(120),
  "asset_id" UUID,
  "private" BOOLEAN NOT NULL DEFAULT true,
  "created_by" UUID,
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX "child_records_child_id_type_occurred_at_idx" ON "child_records"("child_id","type","occurred_at");

CREATE TABLE "family_timeline_events" (
  "id" UUID PRIMARY KEY,
  "family_id" UUID NOT NULL REFERENCES "families"("id") ON DELETE CASCADE,
  "actor_id" UUID,
  "event_type" VARCHAR(120) NOT NULL,
  "title" VARCHAR(240) NOT NULL,
  "description" TEXT,
  "occurred_at" TIMESTAMPTZ(6) NOT NULL,
  "metadata" JSONB NOT NULL DEFAULT '{}'
);
CREATE INDEX "family_timeline_events_family_id_occurred_at_idx" ON "family_timeline_events"("family_id","occurred_at");

CREATE TABLE "community_spaces" (
  "id" UUID PRIMARY KEY,
  "name" VARCHAR(200) NOT NULL,
  "slug" VARCHAR(180) NOT NULL UNIQUE,
  "description" TEXT,
  "visibility" "CommunityVisibility" NOT NULL DEFAULT 'PUBLIC',
  "country" VARCHAR(2),
  "language" VARCHAR(16) NOT NULL DEFAULT 'en',
  "pregnancy_stage" VARCHAR(80),
  "child_age_segment" VARCHAR(80),
  "created_by" UUID NOT NULL,
  "status" "ModerationStatus" NOT NULL DEFAULT 'ACTIVE',
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL
);
CREATE INDEX "community_spaces_country_language_status_idx" ON "community_spaces"("country","language","status");

CREATE TABLE "community_memberships" (
  "id" UUID PRIMARY KEY,
  "community_id" UUID NOT NULL REFERENCES "community_spaces"("id") ON DELETE CASCADE,
  "user_id" UUID NOT NULL,
  "role" VARCHAR(40) NOT NULL DEFAULT 'member',
  "joined_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE UNIQUE INDEX "community_memberships_community_id_user_id_key" ON "community_memberships"("community_id","user_id");
CREATE INDEX "community_memberships_user_id_joined_at_idx" ON "community_memberships"("user_id","joined_at");

CREATE TABLE "community_posts" (
  "id" UUID PRIMARY KEY,
  "community_id" UUID NOT NULL REFERENCES "community_spaces"("id") ON DELETE CASCADE,
  "author_id" UUID NOT NULL,
  "topic" VARCHAR(160),
  "title" VARCHAR(300),
  "content" TEXT NOT NULL,
  "locale" VARCHAR(16) NOT NULL DEFAULT 'en',
  "status" "ModerationStatus" NOT NULL DEFAULT 'ACTIVE',
  "metadata" JSONB NOT NULL DEFAULT '{}',
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL
);
CREATE INDEX "community_posts_community_id_status_created_at_idx" ON "community_posts"("community_id","status","created_at");
CREATE INDEX "community_posts_author_id_created_at_idx" ON "community_posts"("author_id","created_at");

CREATE TABLE "community_comments" (
  "id" UUID PRIMARY KEY,
  "post_id" UUID NOT NULL REFERENCES "community_posts"("id") ON DELETE CASCADE,
  "author_id" UUID NOT NULL,
  "parent_id" UUID,
  "content" TEXT NOT NULL,
  "status" "ModerationStatus" NOT NULL DEFAULT 'ACTIVE',
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX "community_comments_post_id_created_at_idx" ON "community_comments"("post_id","created_at");

CREATE TABLE "community_reactions" (
  "post_id" UUID NOT NULL REFERENCES "community_posts"("id") ON DELETE CASCADE,
  "user_id" UUID NOT NULL,
  "type" VARCHAR(40) NOT NULL DEFAULT 'like',
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY ("post_id","user_id","type")
);
CREATE TABLE "community_bookmarks" (
  "post_id" UUID NOT NULL REFERENCES "community_posts"("id") ON DELETE CASCADE,
  "user_id" UUID NOT NULL,
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY ("post_id","user_id")
);
CREATE INDEX "community_bookmarks_user_id_created_at_idx" ON "community_bookmarks"("user_id","created_at");

CREATE TABLE "community_reports" (
  "id" UUID PRIMARY KEY,
  "post_id" UUID NOT NULL REFERENCES "community_posts"("id") ON DELETE CASCADE,
  "reporter_id" UUID NOT NULL,
  "reason" VARCHAR(200) NOT NULL,
  "details" TEXT,
  "status" "ModerationStatus" NOT NULL DEFAULT 'PENDING_REVIEW',
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX "community_reports_status_created_at_idx" ON "community_reports"("status","created_at");

CREATE TABLE "message_threads" (
  "id" UUID PRIMARY KEY,
  "type" VARCHAR(40) NOT NULL DEFAULT 'private',
  "title" VARCHAR(240),
  "created_by" UUID NOT NULL,
  "last_message_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX "message_threads_last_message_at_idx" ON "message_threads"("last_message_at");

CREATE TABLE "message_participants" (
  "thread_id" UUID NOT NULL REFERENCES "message_threads"("id") ON DELETE CASCADE,
  "user_id" UUID NOT NULL,
  "role" VARCHAR(40) NOT NULL DEFAULT 'member',
  "last_read_at" TIMESTAMPTZ(6),
  "joined_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY ("thread_id","user_id")
);
CREATE INDEX "message_participants_user_id_joined_at_idx" ON "message_participants"("user_id","joined_at");

CREATE TABLE "messages" (
  "id" UUID PRIMARY KEY,
  "thread_id" UUID NOT NULL REFERENCES "message_threads"("id") ON DELETE CASCADE,
  "sender_id" UUID NOT NULL,
  "content" TEXT NOT NULL,
  "attachments" JSONB NOT NULL DEFAULT '[]',
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "edited_at" TIMESTAMPTZ(6),
  "deleted_at" TIMESTAMPTZ(6)
);
CREATE INDEX "messages_thread_id_created_at_idx" ON "messages"("thread_id","created_at");
CREATE INDEX "messages_sender_id_created_at_idx" ON "messages"("sender_id","created_at");

CREATE TABLE "marketplace_categories" (
  "id" UUID PRIMARY KEY,
  "name" VARCHAR(180) NOT NULL,
  "slug" VARCHAR(160) NOT NULL UNIQUE,
  "parent_id" UUID,
  "locale" VARCHAR(16) NOT NULL DEFAULT 'en',
  "active" BOOLEAN NOT NULL DEFAULT true,
  "sort_order" INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX "marketplace_categories_parent_id_active_sort_order_idx" ON "marketplace_categories"("parent_id","active","sort_order");

CREATE TABLE "marketplace_brands" (
  "id" UUID PRIMARY KEY,
  "name" VARCHAR(200) NOT NULL,
  "slug" VARCHAR(180) NOT NULL UNIQUE,
  "description" TEXT,
  "logo_url" TEXT,
  "verified" BOOLEAN NOT NULL DEFAULT false,
  "metadata" JSONB NOT NULL DEFAULT '{}'
);
CREATE INDEX "marketplace_brands_verified_name_idx" ON "marketplace_brands"("verified","name");

CREATE TABLE "marketplace_listings" (
  "id" UUID PRIMARY KEY,
  "category_id" UUID NOT NULL REFERENCES "marketplace_categories"("id"),
  "brand_id" UUID REFERENCES "marketplace_brands"("id") ON DELETE SET NULL,
  "seller_account_id" UUID,
  "type" "MarketplaceListingType" NOT NULL,
  "status" "MarketplaceListingStatus" NOT NULL DEFAULT 'DRAFT',
  "name" VARCHAR(300) NOT NULL,
  "slug" VARCHAR(240) NOT NULL UNIQUE,
  "description" TEXT NOT NULL,
  "price" DECIMAL(18,2),
  "currency" VARCHAR(3) NOT NULL DEFAULT 'USD',
  "countries" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "languages" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "featured" BOOLEAN NOT NULL DEFAULT false,
  "sponsored" BOOLEAN NOT NULL DEFAULT false,
  "sponsor_label" VARCHAR(120),
  "recommendation_data" JSONB NOT NULL DEFAULT '{}',
  "media" JSONB NOT NULL DEFAULT '[]',
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL
);
CREATE INDEX "marketplace_listings_category_id_status_featured_idx" ON "marketplace_listings"("category_id","status","featured");

CREATE TABLE "marketplace_carts" (
  "id" UUID PRIMARY KEY,
  "user_id" UUID NOT NULL,
  "currency" VARCHAR(3) NOT NULL DEFAULT 'USD',
  "expires_at" TIMESTAMPTZ(6),
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL
);
CREATE INDEX "marketplace_carts_user_id_updated_at_idx" ON "marketplace_carts"("user_id","updated_at");
CREATE TABLE "marketplace_cart_items" (
  "cart_id" UUID NOT NULL REFERENCES "marketplace_carts"("id") ON DELETE CASCADE,
  "listing_id" UUID NOT NULL REFERENCES "marketplace_listings"("id"),
  "quantity" INTEGER NOT NULL DEFAULT 1,
  "metadata" JSONB NOT NULL DEFAULT '{}',
  PRIMARY KEY ("cart_id","listing_id")
);

CREATE TABLE "marketplace_orders" (
  "id" UUID PRIMARY KEY,
  "user_id" UUID NOT NULL,
  "status" "CommerceStatus" NOT NULL DEFAULT 'PENDING',
  "currency" VARCHAR(3) NOT NULL DEFAULT 'USD',
  "subtotal" DECIMAL(18,2) NOT NULL,
  "total" DECIMAL(18,2) NOT NULL,
  "country" VARCHAR(2),
  "billing_snapshot" JSONB NOT NULL DEFAULT '{}',
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL
);
CREATE INDEX "marketplace_orders_user_id_status_created_at_idx" ON "marketplace_orders"("user_id","status","created_at");
CREATE TABLE "marketplace_order_items" (
  "id" UUID PRIMARY KEY,
  "order_id" UUID NOT NULL REFERENCES "marketplace_orders"("id") ON DELETE CASCADE,
  "listing_id" UUID NOT NULL REFERENCES "marketplace_listings"("id"),
  "name" VARCHAR(300) NOT NULL,
  "unit_price" DECIMAL(18,2) NOT NULL,
  "quantity" INTEGER NOT NULL,
  "metadata" JSONB NOT NULL DEFAULT '{}'
);
CREATE INDEX "marketplace_order_items_order_id_idx" ON "marketplace_order_items"("order_id");

CREATE TABLE "subscription_plans" (
  "id" UUID PRIMARY KEY,
  "tier" "SubscriptionTier" NOT NULL UNIQUE,
  "name" VARCHAR(200) NOT NULL,
  "description" TEXT,
  "price_monthly" DECIMAL(18,2),
  "price_annual" DECIMAL(18,2),
  "currency" VARCHAR(3) NOT NULL DEFAULT 'USD',
  "features" JSONB NOT NULL DEFAULT '[]',
  "regional_pricing" JSONB NOT NULL DEFAULT '{}',
  "active" BOOLEAN NOT NULL DEFAULT true
);
CREATE TABLE "subscriptions" (
  "id" UUID PRIMARY KEY,
  "user_id" UUID NOT NULL,
  "family_id" UUID,
  "plan_id" UUID NOT NULL REFERENCES "subscription_plans"("id"),
  "status" "SubscriptionStatus" NOT NULL DEFAULT 'ACTIVE',
  "provider" "PaymentProvider",
  "provider_subscription_id" VARCHAR(240),
  "current_period_start" TIMESTAMPTZ(6) NOT NULL,
  "current_period_end" TIMESTAMPTZ(6) NOT NULL,
  "cancel_at_period_end" BOOLEAN NOT NULL DEFAULT false,
  "metadata" JSONB NOT NULL DEFAULT '{}',
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL
);
CREATE INDEX "subscriptions_user_id_status_current_period_end_idx" ON "subscriptions"("user_id","status","current_period_end");
CREATE INDEX "subscriptions_family_id_status_idx" ON "subscriptions"("family_id","status");

CREATE TABLE "premium_entitlements" (
  "id" UUID PRIMARY KEY,
  "subscription_id" UUID NOT NULL REFERENCES "subscriptions"("id") ON DELETE CASCADE,
  "key" VARCHAR(160) NOT NULL,
  "value" JSONB NOT NULL DEFAULT '{}',
  "starts_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "ends_at" TIMESTAMPTZ(6)
);
CREATE UNIQUE INDEX "premium_entitlements_subscription_id_key_key" ON "premium_entitlements"("subscription_id","key");
CREATE INDEX "premium_entitlements_key_ends_at_idx" ON "premium_entitlements"("key","ends_at");

CREATE TABLE "payment_customers" (
  "id" UUID PRIMARY KEY,
  "user_id" UUID NOT NULL,
  "provider" "PaymentProvider" NOT NULL,
  "provider_customer_id" VARCHAR(240) NOT NULL,
  "country" VARCHAR(2),
  "currency" VARCHAR(3),
  "metadata" JSONB NOT NULL DEFAULT '{}',
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE UNIQUE INDEX "payment_customers_provider_provider_customer_id_key" ON "payment_customers"("provider","provider_customer_id");
CREATE INDEX "payment_customers_user_id_provider_idx" ON "payment_customers"("user_id","provider");

CREATE TABLE "payment_transactions" (
  "id" UUID PRIMARY KEY,
  "user_id" UUID NOT NULL,
  "order_id" UUID REFERENCES "marketplace_orders"("id") ON DELETE SET NULL,
  "subscription_id" UUID,
  "provider" "PaymentProvider" NOT NULL,
  "provider_payment_id" VARCHAR(240),
  "status" "PaymentStatus" NOT NULL DEFAULT 'CREATED',
  "amount" DECIMAL(18,2) NOT NULL,
  "currency" VARCHAR(3) NOT NULL DEFAULT 'USD',
  "idempotency_key" VARCHAR(200) NOT NULL UNIQUE,
  "metadata" JSONB NOT NULL DEFAULT '{}',
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL
);
CREATE INDEX "payment_transactions_user_id_status_created_at_idx" ON "payment_transactions"("user_id","status","created_at");
CREATE INDEX "payment_transactions_subscription_id_created_at_idx" ON "payment_transactions"("subscription_id","created_at");

CREATE TABLE "invoices" (
  "id" UUID PRIMARY KEY,
  "subscription_id" UUID REFERENCES "subscriptions"("id") ON DELETE SET NULL,
  "user_id" UUID NOT NULL,
  "number" VARCHAR(100) NOT NULL UNIQUE,
  "status" "CommerceStatus" NOT NULL DEFAULT 'PENDING',
  "amount" DECIMAL(18,2) NOT NULL,
  "currency" VARCHAR(3) NOT NULL DEFAULT 'USD',
  "due_at" TIMESTAMPTZ(6),
  "paid_at" TIMESTAMPTZ(6),
  "document_url" TEXT,
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX "invoices_user_id_status_created_at_idx" ON "invoices"("user_id","status","created_at");

CREATE TABLE "appointments" (
  "id" UUID PRIMARY KEY,
  "family_id" UUID REFERENCES "families"("id") ON DELETE SET NULL,
  "child_id" UUID,
  "patient_user_id" UUID NOT NULL,
  "provider_id" VARCHAR(200) NOT NULL,
  "type" "AppointmentType" NOT NULL,
  "status" "AppointmentStatus" NOT NULL DEFAULT 'REQUESTED',
  "starts_at" TIMESTAMPTZ(6) NOT NULL,
  "ends_at" TIMESTAMPTZ(6) NOT NULL,
  "timezone" VARCHAR(100) NOT NULL,
  "reason" TEXT,
  "reminder_config" JSONB NOT NULL DEFAULT '{}',
  "metadata" JSONB NOT NULL DEFAULT '{}',
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL
);
CREATE INDEX "appointments_patient_user_id_starts_at_idx" ON "appointments"("patient_user_id","starts_at");
CREATE INDEX "appointments_provider_id_starts_at_idx" ON "appointments"("provider_id","starts_at");

CREATE TABLE "healthcare_sessions" (
  "id" UUID PRIMARY KEY,
  "appointment_id" UUID NOT NULL UNIQUE REFERENCES "appointments"("id") ON DELETE CASCADE,
  "secure_room_reference" VARCHAR(240),
  "encrypted_notes" TEXT,
  "consent_version" VARCHAR(80) NOT NULL,
  "started_at" TIMESTAMPTZ(6),
  "ended_at" TIMESTAMPTZ(6),
  "metadata" JSONB NOT NULL DEFAULT '{}'
);

CREATE TABLE "referrals" (
  "id" UUID PRIMARY KEY,
  "referrer_id" UUID NOT NULL,
  "code" VARCHAR(80) NOT NULL UNIQUE,
  "campaign" VARCHAR(160),
  "status" "ReferralStatus" NOT NULL DEFAULT 'CREATED',
  "country" VARCHAR(2),
  "clicks" INTEGER NOT NULL DEFAULT 0,
  "conversions" INTEGER NOT NULL DEFAULT 0,
  "reward_data" JSONB NOT NULL DEFAULT '{}',
  "expires_at" TIMESTAMPTZ(6),
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX "referrals_referrer_id_status_created_at_idx" ON "referrals"("referrer_id","status","created_at");
CREATE TABLE "referral_invitations" (
  "id" UUID PRIMARY KEY,
  "referral_id" UUID NOT NULL REFERENCES "referrals"("id") ON DELETE CASCADE,
  "email_hash" VARCHAR(128),
  "invited_user_id" UUID,
  "status" "ReferralStatus" NOT NULL DEFAULT 'CREATED',
  "metadata" JSONB NOT NULL DEFAULT '{}',
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "converted_at" TIMESTAMPTZ(6)
);
CREATE INDEX "referral_invitations_referral_id_status_idx" ON "referral_invitations"("referral_id","status");

CREATE TABLE "achievements" (
  "id" UUID PRIMARY KEY,
  "key" VARCHAR(160) NOT NULL UNIQUE,
  "name" VARCHAR(200) NOT NULL,
  "description" TEXT,
  "criteria" JSONB NOT NULL DEFAULT '{}',
  "active" BOOLEAN NOT NULL DEFAULT true
);
CREATE TABLE "user_achievements" (
  "achievement_id" UUID NOT NULL REFERENCES "achievements"("id") ON DELETE CASCADE,
  "user_id" UUID NOT NULL,
  "progress" DECIMAL(7,4) NOT NULL DEFAULT 0,
  "metadata" JSONB NOT NULL DEFAULT '{}',
  "awarded_at" TIMESTAMPTZ(6),
  "updated_at" TIMESTAMPTZ(6) NOT NULL,
  PRIMARY KEY ("achievement_id","user_id")
);
CREATE INDEX "user_achievements_user_id_awarded_at_idx" ON "user_achievements"("user_id","awarded_at");
