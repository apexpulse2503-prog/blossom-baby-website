CREATE TYPE "PlatformEventCategory" AS ENUM ('NAVIGATION','ENGAGEMENT','CONVERSION','CONTENT','ADVERTISING','SOCIAL','LOCALIZATION','LEIA','SYSTEM','MOBILE');
CREATE TYPE "ConversationStatus" AS ENUM ('ACTIVE','COMPLETED','ARCHIVED','DELETED');
CREATE TYPE "ConversationRole" AS ENUM ('USER','LEIA','SYSTEM','TOOL');
CREATE TYPE "LeiaRisk" AS ENUM ('NONE','LOW','MEDIUM','HIGH','CRITICAL');
CREATE TYPE "LeiaSafetyAction" AS ENUM ('ALLOW','ADD_DISCLAIMER','SAFE_COMPLETION','ESCALATE','BLOCK');
CREATE TYPE "RecommendationKind" AS ENUM ('ARTICLE','VIDEO','PODCAST','KNOWLEDGE_CATEGORY','HEALTHCARE_PAGE','COMMUNITY_PAGE','PREMIUM_CONTENT');
CREATE TYPE "RecommendationOutcomeType" AS ENUM ('VIEWED','CLICKED','SAVED','DISMISSED','CONVERTED');
CREATE TYPE "ReportPeriod" AS ENUM ('DAILY','WEEKLY','MONTHLY','QUARTERLY','YEARLY');
CREATE TYPE "ReportFormat" AS ENUM ('CSV','EXCEL','PDF');
CREATE TYPE "ReportStatus" AS ENUM ('QUEUED','PROCESSING','READY','FAILED');

CREATE TABLE "platform_events" (
  "id" UUID PRIMARY KEY,
  "event_type" VARCHAR(160) NOT NULL,
  "category" "PlatformEventCategory" NOT NULL,
  "user_id" UUID REFERENCES "users"("id") ON DELETE SET NULL,
  "session_id" VARCHAR(200) NOT NULL,
  "anonymous_id" VARCHAR(200) NOT NULL,
  "country" VARCHAR(2),
  "language" VARCHAR(16) NOT NULL DEFAULT 'en',
  "device" VARCHAR(80),
  "browser" VARCHAR(100),
  "os" VARCHAR(100),
  "page" TEXT NOT NULL,
  "referrer" TEXT,
  "utm_source" VARCHAR(160),
  "utm_medium" VARCHAR(160),
  "utm_campaign" VARCHAR(200),
  "utm_content" VARCHAR(200),
  "utm_term" VARCHAR(200),
  "metadata" JSONB NOT NULL DEFAULT '{}',
  "created_at" TIMESTAMPTZ(6) NOT NULL
);

CREATE TABLE "analytics_aggregates" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "metric" VARCHAR(160) NOT NULL,
  "dimension" VARCHAR(160) NOT NULL,
  "value_key" VARCHAR(240) NOT NULL,
  "period_start" TIMESTAMPTZ(6) NOT NULL,
  "period_end" TIMESTAMPTZ(6) NOT NULL,
  "value" DECIMAL(24,6) NOT NULL,
  "metadata" JSONB NOT NULL DEFAULT '{}',
  "calculated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE ("metric","dimension","value_key","period_start","period_end")
);

CREATE TABLE "funnel_definitions" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "name" VARCHAR(240) NOT NULL,
  "slug" VARCHAR(200) NOT NULL UNIQUE,
  "steps" JSONB NOT NULL,
  "active" BOOLEAN NOT NULL DEFAULT true,
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE "funnel_snapshots" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "funnel_id" UUID NOT NULL REFERENCES "funnel_definitions"("id") ON DELETE CASCADE,
  "period_start" TIMESTAMPTZ(6) NOT NULL,
  "period_end" TIMESTAMPTZ(6) NOT NULL,
  "country" VARCHAR(2),
  "language" VARCHAR(16),
  "steps" JSONB NOT NULL,
  "calculated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE "generated_reports" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "name" VARCHAR(240) NOT NULL,
  "period" "ReportPeriod" NOT NULL,
  "format" "ReportFormat" NOT NULL,
  "status" "ReportStatus" NOT NULL DEFAULT 'QUEUED',
  "filters" JSONB NOT NULL DEFAULT '{}',
  "storage_key" TEXT,
  "requested_by" UUID,
  "error" TEXT,
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "completed_at" TIMESTAMPTZ(6)
);

CREATE TABLE "leia_conversations" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "user_id" UUID REFERENCES "users"("id") ON DELETE SET NULL,
  "session_id" VARCHAR(200) NOT NULL,
  "anonymous_id" VARCHAR(200),
  "language" VARCHAR(16) NOT NULL DEFAULT 'en',
  "country" VARCHAR(2),
  "title" VARCHAR(300),
  "mode" VARCHAR(40) NOT NULL DEFAULT 'text',
  "status" "ConversationStatus" NOT NULL DEFAULT 'ACTIVE',
  "metadata" JSONB NOT NULL DEFAULT '{}',
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "last_message_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE "leia_messages" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "conversation_id" UUID NOT NULL REFERENCES "leia_conversations"("id") ON DELETE CASCADE,
  "role" "ConversationRole" NOT NULL,
  "content" TEXT NOT NULL,
  "redacted_content" TEXT,
  "language" VARCHAR(16) NOT NULL DEFAULT 'en',
  "citations" JSONB NOT NULL DEFAULT '[]',
  "model_provider" VARCHAR(100),
  "model_version" VARCHAR(160),
  "latency_ms" INTEGER,
  "cached" BOOLEAN NOT NULL DEFAULT false,
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE "leia_safety_assessments" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "conversation_id" UUID NOT NULL REFERENCES "leia_conversations"("id") ON DELETE CASCADE,
  "risk" "LeiaRisk" NOT NULL,
  "categories" TEXT[] NOT NULL DEFAULT '{}',
  "action" "LeiaSafetyAction" NOT NULL,
  "medical_disclaimer_required" BOOLEAN NOT NULL DEFAULT false,
  "emergency_resources_required" BOOLEAN NOT NULL DEFAULT false,
  "reasons" JSONB NOT NULL DEFAULT '[]',
  "model_version" VARCHAR(100) NOT NULL DEFAULT 'rules-v1',
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE "leia_feedback" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "conversation_id" UUID NOT NULL REFERENCES "leia_conversations"("id") ON DELETE CASCADE,
  "message_id" UUID,
  "rating" INTEGER,
  "helpful" BOOLEAN,
  "comment" TEXT,
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE "leia_recommendations" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "user_id" UUID REFERENCES "users"("id") ON DELETE CASCADE,
  "anonymous_id" VARCHAR(200),
  "kind" "RecommendationKind" NOT NULL,
  "target_id" VARCHAR(240) NOT NULL,
  "target_url" TEXT NOT NULL,
  "title" VARCHAR(300) NOT NULL,
  "reason" TEXT NOT NULL,
  "score" DECIMAL(5,4) NOT NULL,
  "language" VARCHAR(16) NOT NULL DEFAULT 'en',
  "model_version" VARCHAR(100) NOT NULL DEFAULT 'rules-v1',
  "generated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "expires_at" TIMESTAMPTZ(6) NOT NULL
);
CREATE TABLE "leia_recommendation_outcomes" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "recommendation_id" UUID NOT NULL REFERENCES "leia_recommendations"("id") ON DELETE CASCADE,
  "outcome" "RecommendationOutcomeType" NOT NULL,
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE "leia_knowledge_sources" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "category" VARCHAR(160) NOT NULL,
  "language" VARCHAR(16) NOT NULL DEFAULT 'en',
  "title" VARCHAR(300) NOT NULL,
  "source_type" VARCHAR(100) NOT NULL,
  "canonical_url" TEXT,
  "evidence_level" VARCHAR(80) NOT NULL DEFAULT 'editorial',
  "status" VARCHAR(60) NOT NULL DEFAULT 'draft',
  "reviewed_at" TIMESTAMPTZ(6),
  "next_review_at" TIMESTAMPTZ(6),
  "checksum" VARCHAR(128) NOT NULL,
  "content" TEXT NOT NULL,
  "metadata" JSONB NOT NULL DEFAULT '{}',
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE "personalization_profiles" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "user_id" UUID NOT NULL UNIQUE REFERENCES "users"("id") ON DELETE CASCADE,
  "language" VARCHAR(16) NOT NULL DEFAULT 'en',
  "country" VARCHAR(2),
  "preferred_topics" TEXT[] NOT NULL DEFAULT '{}',
  "visited_pages" TEXT[] NOT NULL DEFAULT '{}',
  "read_articles" TEXT[] NOT NULL DEFAULT '{}',
  "watched_videos" TEXT[] NOT NULL DEFAULT '{}',
  "newsletter_interests" TEXT[] NOT NULL DEFAULT '{}',
  "consent_version" VARCHAR(80) NOT NULL,
  "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE "leia_memories" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "user_id" UUID,
  "anonymous_id" VARCHAR(200),
  "kind" VARCHAR(100) NOT NULL,
  "encrypted_value" TEXT NOT NULL,
  "confidence" DECIMAL(5,4) NOT NULL DEFAULT 1,
  "source" VARCHAR(160) NOT NULL,
  "consent_version" VARCHAR(80) NOT NULL,
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "expires_at" TIMESTAMPTZ(6),
  "deleted_at" TIMESTAMPTZ(6)
);

CREATE INDEX "platform_events_type_created_idx" ON "platform_events" ("event_type","created_at");
CREATE INDEX "platform_events_country_language_idx" ON "platform_events" ("country","language","created_at");
CREATE INDEX "platform_events_page_idx" ON "platform_events" ("page","created_at");
CREATE INDEX "platform_events_user_idx" ON "platform_events" ("user_id","created_at");
CREATE INDEX "platform_events_session_idx" ON "platform_events" ("session_id","created_at");
CREATE INDEX "leia_conversations_user_idx" ON "leia_conversations" ("user_id","last_message_at");
CREATE INDEX "leia_conversations_session_idx" ON "leia_conversations" ("session_id","last_message_at");
CREATE INDEX "leia_messages_conversation_idx" ON "leia_messages" ("conversation_id","created_at");
CREATE INDEX "leia_safety_risk_idx" ON "leia_safety_assessments" ("risk","created_at");
CREATE INDEX "leia_recommendations_user_idx" ON "leia_recommendations" ("user_id","generated_at");
CREATE INDEX "leia_knowledge_category_idx" ON "leia_knowledge_sources" ("category","language","status");
CREATE INDEX "leia_memories_user_kind_idx" ON "leia_memories" ("user_id","kind");
CREATE INDEX "leia_memories_anonymous_kind_idx" ON "leia_memories" ("anonymous_id","kind");

INSERT INTO "roles" ("id","key","name","description","system")
VALUES (gen_random_uuid(),'analytics-manager','Analytics Manager','Analytics Manager platform role',true)
ON CONFLICT ("key") DO NOTHING;
INSERT INTO "permissions" ("id","key","resource","action")
VALUES
  (gen_random_uuid(),'analytics:read','analytics','read'),
  (gen_random_uuid(),'analytics:report','analytics','report'),
  (gen_random_uuid(),'leia:insights','leia','insights')
ON CONFLICT ("key") DO NOTHING;
