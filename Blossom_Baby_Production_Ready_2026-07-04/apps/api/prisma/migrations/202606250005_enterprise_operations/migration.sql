ALTER TYPE "NotificationChannel" ADD VALUE IF NOT EXISTS 'SMS';
ALTER TYPE "NotificationChannel" ADD VALUE IF NOT EXISTS 'TELEGRAM';
ALTER TYPE "NotificationChannel" ADD VALUE IF NOT EXISTS 'WHATSAPP';

CREATE TYPE "OperationalStatus" AS ENUM ('QUEUED', 'RUNNING', 'SUCCEEDED', 'FAILED', 'CANCELLED');
CREATE TYPE "SecuritySeverity" AS ENUM ('INFO', 'LOW', 'MEDIUM', 'HIGH', 'CRITICAL');

CREATE TABLE "global_settings" (
  "key" VARCHAR(200) PRIMARY KEY,
  "category" VARCHAR(100) NOT NULL DEFAULT 'platform',
  "value" JSONB NOT NULL,
  "is_public" BOOLEAN NOT NULL DEFAULT false,
  "is_sensitive" BOOLEAN NOT NULL DEFAULT false,
  "environment" VARCHAR(40) NOT NULL DEFAULT 'all',
  "version" INTEGER NOT NULL DEFAULT 1,
  "updated_by" UUID,
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL
);
CREATE INDEX "global_settings_category_environment_idx" ON "global_settings"("category", "environment");

CREATE TABLE "security_events" (
  "id" UUID PRIMARY KEY,
  "type" VARCHAR(160) NOT NULL,
  "severity" "SecuritySeverity" NOT NULL DEFAULT 'INFO',
  "actor_id" UUID,
  "ip_hash" VARCHAR(128),
  "request_id" VARCHAR(100),
  "metadata" JSONB NOT NULL DEFAULT '{}',
  "resolved_at" TIMESTAMPTZ(6),
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX "security_events_type_created_at_idx" ON "security_events"("type", "created_at");
CREATE INDEX "security_events_severity_resolved_at_created_at_idx" ON "security_events"("severity", "resolved_at", "created_at");
CREATE INDEX "security_events_actor_id_created_at_idx" ON "security_events"("actor_id", "created_at");

CREATE TABLE "job_executions" (
  "id" UUID PRIMARY KEY,
  "queue" VARCHAR(100) NOT NULL,
  "job_id" VARCHAR(160) NOT NULL,
  "name" VARCHAR(160) NOT NULL,
  "status" "OperationalStatus" NOT NULL DEFAULT 'QUEUED',
  "attempts" INTEGER NOT NULL DEFAULT 0,
  "duration_ms" INTEGER,
  "error" TEXT,
  "metadata" JSONB NOT NULL DEFAULT '{}',
  "started_at" TIMESTAMPTZ(6),
  "completed_at" TIMESTAMPTZ(6),
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE UNIQUE INDEX "job_executions_queue_job_id_key" ON "job_executions"("queue", "job_id");
CREATE INDEX "job_executions_queue_status_created_at_idx" ON "job_executions"("queue", "status", "created_at");

CREATE TABLE "backup_records" (
  "id" UUID PRIMARY KEY,
  "type" VARCHAR(80) NOT NULL,
  "status" "OperationalStatus" NOT NULL DEFAULT 'QUEUED',
  "storage_key" TEXT,
  "checksum" VARCHAR(128),
  "requested_by" UUID,
  "metadata" JSONB NOT NULL DEFAULT '{}',
  "started_at" TIMESTAMPTZ(6),
  "completed_at" TIMESTAMPTZ(6),
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX "backup_records_type_status_created_at_idx" ON "backup_records"("type", "status", "created_at");
