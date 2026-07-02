CREATE TYPE "FormType" AS ENUM ('EARLY_ACCESS','NEWSLETTER','CONTACT','HEALTHCARE_PARTNER','ADVERTISER','INVESTOR','PRESS','PARTNER','ASK_LEIA','MEDIA_REQUEST');
CREATE TYPE "FormStatus" AS ENUM ('NEW','REVIEWED','CONTACTED','QUALIFIED','REJECTED','ARCHIVED','CONVERTED');
CREATE TYPE "FormSource" AS ENUM ('WEBSITE','MOBILE_APP','ADMIN','API','IMPORT','PARTNER');
CREATE TYPE "LeadType" AS ENUM ('EARLY_ACCESS_USER','PARENT','PREGNANT_USER','HEALTHCARE_PARTNER','ADVERTISER','INVESTOR','PRESS','PARTNER','NEWSLETTER_SUBSCRIBER','MEDIA_CONTACT');
CREATE TYPE "LeadStatus" AS ENUM ('NEW','VERIFIED','CONTACTED','QUALIFIED','NEGOTIATION','APPROVED','REJECTED','WAITING','CONVERTED','ARCHIVED');
CREATE TYPE "LeadSource" AS ENUM ('WEBSITE_FORM','MOBILE_APP','REFERRAL','ORGANIC','PAID','SOCIAL','EMAIL','EVENT','IMPORT','PARTNER');
CREATE TYPE "LeadActivityType" AS ENUM ('FORM_SUBMITTED','STATUS_CHANGED','NOTE_ADDED','TAG_ADDED','EMAIL_QUEUED','EMAIL_SENT','PROFILE_CREATED','ASSIGNED','EXPORTED');
CREATE TYPE "BusinessAccountType" AS ENUM ('ADVERTISER','HEALTHCARE','INVESTOR','PARTNER','MEDIA');
CREATE TYPE "BusinessAccountStatus" AS ENUM ('NEW','REVIEW','QUALIFIED','ACTIVE','SUSPENDED','REJECTED','ARCHIVED');
CREATE TYPE "HealthcarePartnerType" AS ENUM ('DOCTOR','CLINIC','HOSPITAL','MATERNITY_HOSPITAL','LABORATORY','INSURANCE','DEVELOPMENT_CENTER');
CREATE TYPE "VerificationStatus" AS ENUM ('UNVERIFIED','DOCUMENTS_REQUESTED','UNDER_REVIEW','VERIFIED','REJECTED','EXPIRED');
CREATE TYPE "PartnershipStatus" AS ENUM ('NEW','CONTACTED','QUALIFIED','MEETING','REVIEW','APPROVED','REJECTED','CONTRACTING','ACTIVE','ARCHIVED');
CREATE TYPE "AdvertisingInterest" AS ENUM ('NATIVE_ADS','PREMIUM_BANNERS','AI_SMART_ADS','EMOTIONAL_ADS','INTERACTIVE_ADS','HEALTHCARE_ADS','MARKETPLACE_RECOMMENDATIONS','SPONSORED_CONTENT','VIDEO_ADS');
CREATE TYPE "NewsletterTopic" AS ENUM ('GENERAL','LEIA_WEEKLY','PREGNANCY','BABY','MOTHERHOOD','HEALTHCARE','ADVERTISERS','INVESTORS');
CREATE TYPE "NewsletterStatus" AS ENUM ('PENDING','ACTIVE','UNSUBSCRIBED','BOUNCED','COMPLAINED');
CREATE TYPE "EmailProvider" AS ENUM ('CONSOLE','RESEND','BREVO','SENDGRID','SMTP');
CREATE TYPE "EmailStatus" AS ENUM ('QUEUED','PROCESSING','SENT','DELIVERED','FAILED','BOUNCED','COMPLAINED','CANCELLED');

CREATE TABLE "form_submissions" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "form_type" "FormType" NOT NULL,
  "status" "FormStatus" NOT NULL DEFAULT 'NEW',
  "source" "FormSource" NOT NULL DEFAULT 'WEBSITE',
  "full_name" VARCHAR(200),
  "email" VARCHAR(320),
  "phone" VARCHAR(60),
  "country" VARCHAR(2),
  "language" VARCHAR(16) NOT NULL DEFAULT 'en',
  "company" VARCHAR(240),
  "role" VARCHAR(160),
  "message" TEXT,
  "source_page" TEXT,
  "utm_source" VARCHAR(160),
  "utm_medium" VARCHAR(160),
  "utm_campaign" VARCHAR(200),
  "utm_content" VARCHAR(200),
  "utm_term" VARCHAR(200),
  "user_agent" TEXT,
  "ip_address" VARCHAR(128),
  "device_type" VARCHAR(60),
  "browser" VARCHAR(100),
  "metadata" JSONB NOT NULL DEFAULT '{}',
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "deleted_at" TIMESTAMPTZ(6)
);

CREATE TABLE "leads" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "form_submission_id" UUID NOT NULL UNIQUE REFERENCES "form_submissions"("id") ON DELETE RESTRICT,
  "lead_type" "LeadType" NOT NULL,
  "status" "LeadStatus" NOT NULL DEFAULT 'NEW',
  "source" "LeadSource" NOT NULL DEFAULT 'WEBSITE_FORM',
  "full_name" VARCHAR(200),
  "email" VARCHAR(320),
  "phone" VARCHAR(60),
  "country" VARCHAR(2),
  "language" VARCHAR(16) NOT NULL DEFAULT 'en',
  "company_name" VARCHAR(240),
  "role" VARCHAR(160),
  "message" TEXT,
  "score" INTEGER NOT NULL DEFAULT 0,
  "tags" TEXT[] NOT NULL DEFAULT '{}',
  "assigned_to_id" UUID REFERENCES "users"("id") ON DELETE SET NULL,
  "metadata" JSONB NOT NULL DEFAULT '{}',
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "archived_at" TIMESTAMPTZ(6)
);

CREATE TABLE "lead_notes" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "lead_id" UUID NOT NULL REFERENCES "leads"("id") ON DELETE CASCADE,
  "author_id" UUID,
  "body" TEXT NOT NULL,
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "lead_activities" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "lead_id" UUID NOT NULL REFERENCES "leads"("id") ON DELETE CASCADE,
  "type" "LeadActivityType" NOT NULL,
  "actor_id" UUID,
  "description" TEXT,
  "metadata" JSONB NOT NULL DEFAULT '{}',
  "occurred_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "business_accounts" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "lead_id" UUID NOT NULL UNIQUE REFERENCES "leads"("id") ON DELETE RESTRICT,
  "company_name" VARCHAR(240) NOT NULL,
  "contact_name" VARCHAR(200),
  "email" VARCHAR(320) NOT NULL,
  "phone" VARCHAR(60),
  "country" VARCHAR(2),
  "website" TEXT,
  "industry" VARCHAR(200),
  "status" "BusinessAccountStatus" NOT NULL DEFAULT 'NEW',
  "account_type" "BusinessAccountType" NOT NULL,
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "healthcare_partner_profiles" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "business_account_id" UUID NOT NULL UNIQUE REFERENCES "business_accounts"("id") ON DELETE CASCADE,
  "type" "HealthcarePartnerType" NOT NULL,
  "name" VARCHAR(240) NOT NULL,
  "specialization" VARCHAR(240),
  "country" VARCHAR(2),
  "city" VARCHAR(160),
  "website" TEXT,
  "email" VARCHAR(320) NOT NULL,
  "phone" VARCHAR(60),
  "verification_status" "VerificationStatus" NOT NULL DEFAULT 'UNVERIFIED',
  "partnership_status" "PartnershipStatus" NOT NULL DEFAULT 'NEW',
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "advertiser_profiles" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "business_account_id" UUID NOT NULL UNIQUE REFERENCES "business_accounts"("id") ON DELETE CASCADE,
  "company_name" VARCHAR(240) NOT NULL,
  "industry" VARCHAR(200),
  "country" VARCHAR(2),
  "website" TEXT,
  "contact_person" VARCHAR(200),
  "email" VARCHAR(320) NOT NULL,
  "phone" VARCHAR(60),
  "budget_range" VARCHAR(120),
  "campaign_interest" VARCHAR(200),
  "preferred_formats" "AdvertisingInterest"[] NOT NULL,
  "status" "PartnershipStatus" NOT NULL DEFAULT 'NEW',
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "investor_profiles" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "business_account_id" UUID NOT NULL UNIQUE REFERENCES "business_accounts"("id") ON DELETE CASCADE,
  "name" VARCHAR(200),
  "company" VARCHAR(240) NOT NULL,
  "country" VARCHAR(2),
  "email" VARCHAR(320) NOT NULL,
  "phone" VARCHAR(60),
  "investment_range" VARCHAR(160),
  "investment_type" VARCHAR(160),
  "message" TEXT,
  "status" "PartnershipStatus" NOT NULL DEFAULT 'NEW',
  "documents_requested" TEXT[] NOT NULL DEFAULT '{}',
  "meeting_status" VARCHAR(80) NOT NULL DEFAULT 'not-requested',
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "newsletter_subscribers" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "lead_id" UUID NOT NULL UNIQUE REFERENCES "leads"("id") ON DELETE RESTRICT,
  "email" VARCHAR(320) NOT NULL UNIQUE,
  "language" VARCHAR(16) NOT NULL DEFAULT 'en',
  "country" VARCHAR(2),
  "topics" "NewsletterTopic"[] NOT NULL,
  "source" VARCHAR(160) NOT NULL DEFAULT 'website',
  "status" "NewsletterStatus" NOT NULL DEFAULT 'PENDING',
  "verified_at" TIMESTAMPTZ(6),
  "unsubscribed_at" TIMESTAMPTZ(6),
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "email_logs" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "provider" "EmailProvider" NOT NULL DEFAULT 'CONSOLE',
  "template_key" VARCHAR(160) NOT NULL,
  "recipient_email" VARCHAR(320) NOT NULL,
  "recipient_name" VARCHAR(200),
  "locale" VARCHAR(16) NOT NULL DEFAULT 'en',
  "subject" VARCHAR(300) NOT NULL,
  "payload" JSONB NOT NULL DEFAULT '{}',
  "status" "EmailStatus" NOT NULL DEFAULT 'QUEUED',
  "provider_id" VARCHAR(240),
  "error_message" TEXT,
  "scheduled_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "sent_at" TIMESTAMPTZ(6),
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX "form_submissions_email_idx" ON "form_submissions" ("email");
CREATE INDEX "form_submissions_type_status_created_idx" ON "form_submissions" ("form_type","status","created_at");
CREATE INDEX "form_submissions_country_language_idx" ON "form_submissions" ("country","language");
CREATE INDEX "form_submissions_company_idx" ON "form_submissions" ("company");
CREATE INDEX "leads_email_idx" ON "leads" ("email");
CREATE INDEX "leads_type_status_created_idx" ON "leads" ("lead_type","status","created_at");
CREATE INDEX "leads_country_language_idx" ON "leads" ("country","language");
CREATE INDEX "leads_company_idx" ON "leads" ("company_name");
CREATE INDEX "leads_score_created_idx" ON "leads" ("score","created_at");
CREATE INDEX "lead_notes_lead_created_idx" ON "lead_notes" ("lead_id","created_at");
CREATE INDEX "lead_activities_lead_time_idx" ON "lead_activities" ("lead_id","occurred_at");
CREATE INDEX "lead_activities_type_time_idx" ON "lead_activities" ("type","occurred_at");
CREATE INDEX "business_accounts_email_idx" ON "business_accounts" ("email");
CREATE INDEX "business_accounts_type_status_created_idx" ON "business_accounts" ("account_type","status","created_at");
CREATE INDEX "business_accounts_country_idx" ON "business_accounts" ("country");
CREATE INDEX "business_accounts_company_idx" ON "business_accounts" ("company_name");
CREATE INDEX "healthcare_verification_partnership_idx" ON "healthcare_partner_profiles" ("verification_status","partnership_status","created_at");
CREATE INDEX "healthcare_country_city_idx" ON "healthcare_partner_profiles" ("country","city");
CREATE INDEX "advertiser_company_idx" ON "advertiser_profiles" ("company_name");
CREATE INDEX "advertiser_status_created_idx" ON "advertiser_profiles" ("status","created_at");
CREATE INDEX "advertiser_country_idx" ON "advertiser_profiles" ("country");
CREATE INDEX "investor_company_idx" ON "investor_profiles" ("company");
CREATE INDEX "investor_status_created_idx" ON "investor_profiles" ("status","created_at");
CREATE INDEX "investor_country_idx" ON "investor_profiles" ("country");
CREATE INDEX "newsletter_status_created_idx" ON "newsletter_subscribers" ("status","created_at");
CREATE INDEX "newsletter_country_language_idx" ON "newsletter_subscribers" ("country","language");
CREATE INDEX "email_logs_recipient_idx" ON "email_logs" ("recipient_email");
CREATE INDEX "email_logs_status_schedule_idx" ON "email_logs" ("status","scheduled_at");
CREATE INDEX "email_logs_template_created_idx" ON "email_logs" ("template_key","created_at");

INSERT INTO "roles" ("id","key","name","description","system")
VALUES
  (gen_random_uuid(),'crm-manager','CRM Manager','CRM Manager platform role',true),
  (gen_random_uuid(),'sales-manager','Sales Manager','Sales Manager platform role',true),
  (gen_random_uuid(),'support-manager','Support Manager','Support Manager platform role',true)
ON CONFLICT ("key") DO NOTHING;

INSERT INTO "permissions" ("id","key","resource","action")
VALUES
  (gen_random_uuid(),'crm:read','crm','read'),
  (gen_random_uuid(),'crm:update','crm','update'),
  (gen_random_uuid(),'crm:delete','crm','delete'),
  (gen_random_uuid(),'crm:export','crm','export')
ON CONFLICT ("key") DO NOTHING;
