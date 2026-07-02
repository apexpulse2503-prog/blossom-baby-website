ALTER TYPE "FamilyMemberRole" ADD VALUE IF NOT EXISTS 'GRANDPARENT';
ALTER TYPE "HealthcarePartnerType" ADD VALUE IF NOT EXISTS 'EDUCATIONAL_SPECIALIST';
ALTER TABLE "achievements" ADD COLUMN "category" VARCHAR(80) NOT NULL DEFAULT 'family';
CREATE INDEX "achievements_category_active_idx" ON "achievements"("category","active");

CREATE TYPE "DocumentType" AS ENUM ('MEDICAL','ULTRASOUND','TEST_RESULT','VACCINATION','INSURANCE','CERTIFICATE','PHOTO','VIDEO','OTHER');
CREATE TYPE "HealthRecordType" AS ENUM ('PREGNANCY','MOTHER','CHILD','GROWTH','VACCINATION','MEDICAL_HISTORY','ALLERGY','MEDICATION');
CREATE TYPE "CalendarEventType" AS ENUM ('APPOINTMENT','VACCINATION','REMINDER','BIRTHDAY','MILESTONE','TASK','OTHER');
CREATE TYPE "TaskStatus" AS ENUM ('OPEN','IN_PROGRESS','COMPLETED','CANCELLED');
CREATE TYPE "AutomationStatus" AS ENUM ('ACTIVE','PAUSED','ARCHIVED');
CREATE TYPE "IntegrationProvider" AS ENUM ('GOOGLE_CALENDAR','APPLE_CALENDAR','GOOGLE_DRIVE','APPLE_HEALTH','GOOGLE_FIT','STRIPE','PAYPAL','EMAIL','ANALYTICS','HEALTHCARE','CUSTOM');
CREATE TYPE "IntegrationStatus" AS ENUM ('PENDING','CONNECTED','ERROR','DISCONNECTED');
CREATE TYPE "DomainEventStatus" AS ENUM ('PENDING','PUBLISHED','FAILED');

CREATE TABLE "family_documents" (
  "id" UUID PRIMARY KEY, "family_id" UUID NOT NULL, "child_id" UUID, "pregnancy_id" UUID,
  "owner_user_id" UUID NOT NULL, "type" "DocumentType" NOT NULL, "title" VARCHAR(300) NOT NULL,
  "description" TEXT, "language" VARCHAR(16) NOT NULL DEFAULT 'en', "country" VARCHAR(2),
  "current_version" INTEGER NOT NULL DEFAULT 1, "metadata" JSONB NOT NULL DEFAULT '{}',
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updated_at" TIMESTAMPTZ(6) NOT NULL
);
CREATE INDEX "family_documents_family_id_created_at_idx" ON "family_documents"("family_id","created_at");
CREATE INDEX "family_documents_child_id_type_created_at_idx" ON "family_documents"("child_id","type","created_at");
CREATE INDEX "family_documents_country_language_idx" ON "family_documents"("country","language");

CREATE TABLE "document_versions" (
  "id" UUID PRIMARY KEY, "document_id" UUID NOT NULL REFERENCES "family_documents"("id") ON DELETE CASCADE,
  "version" INTEGER NOT NULL, "asset_id" UUID NOT NULL, "checksum" VARCHAR(128),
  "mime_type" VARCHAR(200) NOT NULL, "bytes" BIGINT NOT NULL, "created_by" UUID NOT NULL,
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE UNIQUE INDEX "document_versions_document_id_version_key" ON "document_versions"("document_id","version");
CREATE INDEX "document_versions_asset_id_idx" ON "document_versions"("asset_id");

CREATE TABLE "health_records" (
  "id" UUID PRIMARY KEY, "family_id" UUID NOT NULL, "child_id" UUID, "pregnancy_id" UUID,
  "subject_user_id" UUID, "type" "HealthRecordType" NOT NULL, "title" VARCHAR(300) NOT NULL,
  "occurred_at" TIMESTAMPTZ(6) NOT NULL, "provider_id" UUID, "document_id" UUID,
  "encrypted_data" TEXT NOT NULL, "created_by" UUID NOT NULL,
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX "health_records_family_id_type_occurred_at_idx" ON "health_records"("family_id","type","occurred_at");
CREATE INDEX "health_records_child_id_type_occurred_at_idx" ON "health_records"("child_id","type","occurred_at");
CREATE INDEX "health_records_document_id_idx" ON "health_records"("document_id");

CREATE TABLE "healthcare_directory_profiles" (
  "id" UUID PRIMARY KEY, "partner_profile_id" UUID NOT NULL UNIQUE, "slug" VARCHAR(220) NOT NULL UNIQUE,
  "languages" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[], "specializations" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "service_countries" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[], "address" JSONB NOT NULL DEFAULT '{}',
  "rating_average" DECIMAL(3,2), "rating_count" INTEGER NOT NULL DEFAULT 0,
  "accepting_referrals" BOOLEAN NOT NULL DEFAULT false, "directory_visible" BOOLEAN NOT NULL DEFAULT false,
  "recommendation_data" JSONB NOT NULL DEFAULT '{}',
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updated_at" TIMESTAMPTZ(6) NOT NULL
);
CREATE INDEX "healthcare_directory_profiles_directory_visible_rating_average_idx" ON "healthcare_directory_profiles"("directory_visible","rating_average");

CREATE TABLE "healthcare_referrals" (
  "id" UUID PRIMARY KEY, "directory_profile_id" UUID NOT NULL REFERENCES "healthcare_directory_profiles"("id"),
  "family_id" UUID NOT NULL, "child_id" UUID, "pregnancy_id" UUID, "requested_by" UUID NOT NULL,
  "type" VARCHAR(80) NOT NULL, "reason" TEXT, "status" "ReferralStatus" NOT NULL DEFAULT 'CREATED',
  "routing_data" JSONB NOT NULL DEFAULT '{}', "appointment_id" UUID,
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updated_at" TIMESTAMPTZ(6) NOT NULL
);
CREATE INDEX "healthcare_referrals_family_id_status_created_at_idx" ON "healthcare_referrals"("family_id","status","created_at");
CREATE INDEX "healthcare_referrals_child_id_created_at_idx" ON "healthcare_referrals"("child_id","created_at");
CREATE INDEX "healthcare_referrals_appointment_id_idx" ON "healthcare_referrals"("appointment_id");

CREATE TABLE "calendar_events" (
  "id" UUID PRIMARY KEY, "family_id" UUID NOT NULL, "child_id" UUID, "appointment_id" UUID,
  "type" "CalendarEventType" NOT NULL, "title" VARCHAR(300) NOT NULL, "description" TEXT,
  "starts_at" TIMESTAMPTZ(6) NOT NULL, "ends_at" TIMESTAMPTZ(6), "timezone" VARCHAR(100) NOT NULL,
  "recurrence_rule" VARCHAR(500), "reminder_rules" JSONB NOT NULL DEFAULT '[]',
  "source" VARCHAR(80) NOT NULL DEFAULT 'manual', "created_by" UUID NOT NULL,
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updated_at" TIMESTAMPTZ(6) NOT NULL
);
CREATE INDEX "calendar_events_family_id_starts_at_idx" ON "calendar_events"("family_id","starts_at");
CREATE INDEX "calendar_events_child_id_starts_at_idx" ON "calendar_events"("child_id","starts_at");
CREATE INDEX "calendar_events_appointment_id_idx" ON "calendar_events"("appointment_id");

CREATE TABLE "family_tasks" (
  "id" UUID PRIMARY KEY, "family_id" UUID NOT NULL, "child_id" UUID, "pregnancy_id" UUID,
  "title" VARCHAR(300) NOT NULL, "description" TEXT, "category" VARCHAR(100) NOT NULL,
  "status" "TaskStatus" NOT NULL DEFAULT 'OPEN', "priority" INTEGER NOT NULL DEFAULT 0,
  "due_at" TIMESTAMPTZ(6), "recurrence_rule" VARCHAR(500), "assigned_to" UUID, "created_by" UUID NOT NULL,
  "completed_at" TIMESTAMPTZ(6), "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL
);
CREATE INDEX "family_tasks_family_id_status_due_at_idx" ON "family_tasks"("family_id","status","due_at");
CREATE INDEX "family_tasks_child_id_status_idx" ON "family_tasks"("child_id","status");
CREATE INDEX "family_tasks_assigned_to_status_due_at_idx" ON "family_tasks"("assigned_to","status","due_at");

CREATE TABLE "reward_accounts" (
  "id" UUID PRIMARY KEY, "user_id" UUID NOT NULL UNIQUE, "points" BIGINT NOT NULL DEFAULT 0,
  "level" INTEGER NOT NULL DEFAULT 1, "badges" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "updated_at" TIMESTAMPTZ(6) NOT NULL
);
CREATE INDEX "reward_accounts_level_points_idx" ON "reward_accounts"("level","points");
CREATE TABLE "reward_transactions" (
  "id" UUID PRIMARY KEY, "account_id" UUID NOT NULL REFERENCES "reward_accounts"("id") ON DELETE CASCADE,
  "type" VARCHAR(80) NOT NULL, "points" INTEGER NOT NULL, "source" VARCHAR(120) NOT NULL,
  "source_id" VARCHAR(160), "metadata" JSONB NOT NULL DEFAULT '{}',
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX "reward_transactions_account_id_created_at_idx" ON "reward_transactions"("account_id","created_at");

CREATE TABLE "notification_receipts" (
  "id" UUID PRIMARY KEY, "notification_id" UUID NOT NULL, "user_id" UUID NOT NULL, "family_id" UUID,
  "category" VARCHAR(80) NOT NULL DEFAULT 'system', "read_at" TIMESTAMPTZ(6), "archived_at" TIMESTAMPTZ(6),
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE UNIQUE INDEX "notification_receipts_notification_id_user_id_key" ON "notification_receipts"("notification_id","user_id");
CREATE INDEX "notification_receipts_user_id_read_at_created_at_idx" ON "notification_receipts"("user_id","read_at","created_at");
CREATE INDEX "notification_receipts_family_id_created_at_idx" ON "notification_receipts"("family_id","created_at");

CREATE TABLE "automation_rules" (
  "id" UUID PRIMARY KEY, "family_id" UUID, "name" VARCHAR(240) NOT NULL, "trigger" VARCHAR(160) NOT NULL,
  "conditions" JSONB NOT NULL DEFAULT '{}', "actions" JSONB NOT NULL DEFAULT '[]', "schedule" VARCHAR(200),
  "status" "AutomationStatus" NOT NULL DEFAULT 'ACTIVE', "created_by" UUID NOT NULL,
  "last_run_at" TIMESTAMPTZ(6), "next_run_at" TIMESTAMPTZ(6),
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updated_at" TIMESTAMPTZ(6) NOT NULL
);
CREATE INDEX "automation_rules_family_id_status_next_run_at_idx" ON "automation_rules"("family_id","status","next_run_at");
CREATE TABLE "automation_runs" (
  "id" UUID PRIMARY KEY, "rule_id" UUID NOT NULL REFERENCES "automation_rules"("id") ON DELETE CASCADE,
  "status" "OperationalStatus" NOT NULL DEFAULT 'QUEUED', "input" JSONB NOT NULL DEFAULT '{}',
  "output" JSONB NOT NULL DEFAULT '{}', "error" TEXT, "started_at" TIMESTAMPTZ(6),
  "completed_at" TIMESTAMPTZ(6), "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX "automation_runs_rule_id_status_created_at_idx" ON "automation_runs"("rule_id","status","created_at");

CREATE TABLE "integration_connections" (
  "id" UUID PRIMARY KEY, "user_id" UUID, "family_id" UUID, "provider" "IntegrationProvider" NOT NULL,
  "status" "IntegrationStatus" NOT NULL DEFAULT 'PENDING', "external_account_ref" VARCHAR(240),
  "encrypted_token" TEXT, "scopes" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[], "configuration" JSONB NOT NULL DEFAULT '{}',
  "last_sync_at" TIMESTAMPTZ(6), "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL
);
CREATE INDEX "integration_connections_user_id_provider_status_idx" ON "integration_connections"("user_id","provider","status");
CREATE INDEX "integration_connections_family_id_provider_idx" ON "integration_connections"("family_id","provider");

CREATE TABLE "domain_events" (
  "id" UUID PRIMARY KEY, "event_type" VARCHAR(180) NOT NULL, "aggregate_type" VARCHAR(120) NOT NULL,
  "aggregate_id" VARCHAR(180) NOT NULL, "payload" JSONB NOT NULL, "metadata" JSONB NOT NULL DEFAULT '{}',
  "status" "DomainEventStatus" NOT NULL DEFAULT 'PENDING', "attempts" INTEGER NOT NULL DEFAULT 0,
  "occurred_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP, "published_at" TIMESTAMPTZ(6)
);
CREATE INDEX "domain_events_status_occurred_at_idx" ON "domain_events"("status","occurred_at");
CREATE INDEX "domain_events_aggregate_type_aggregate_id_occurred_at_idx" ON "domain_events"("aggregate_type","aggregate_id","occurred_at");

CREATE TABLE "webhook_subscriptions" (
  "id" UUID PRIMARY KEY, "owner_id" UUID NOT NULL, "url" TEXT NOT NULL, "event_types" TEXT[] NOT NULL,
  "secret_hash" VARCHAR(128) NOT NULL, "active" BOOLEAN NOT NULL DEFAULT true,
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX "webhook_subscriptions_owner_id_active_idx" ON "webhook_subscriptions"("owner_id","active");
CREATE TABLE "webhook_deliveries" (
  "id" UUID PRIMARY KEY, "subscription_id" UUID NOT NULL REFERENCES "webhook_subscriptions"("id") ON DELETE CASCADE,
  "event_id" UUID NOT NULL, "status" "OperationalStatus" NOT NULL DEFAULT 'QUEUED',
  "attempts" INTEGER NOT NULL DEFAULT 0, "response_code" INTEGER, "next_attempt_at" TIMESTAMPTZ(6),
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX "webhook_deliveries_event_id_status_idx" ON "webhook_deliveries"("event_id","status");
CREATE INDEX "webhook_deliveries_status_next_attempt_at_idx" ON "webhook_deliveries"("status","next_attempt_at");
