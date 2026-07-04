CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TYPE "UserStatus" AS ENUM ('PENDING_VERIFICATION', 'ACTIVE', 'SUSPENDED', 'DISABLED', 'DELETED');
CREATE TYPE "IdentityProvider" AS ENUM ('EMAIL', 'GOOGLE', 'APPLE', 'FACEBOOK');
CREATE TYPE "SessionStatus" AS ENUM ('ACTIVE', 'REVOKED', 'EXPIRED');
CREATE TYPE "NotificationChannel" AS ENUM ('EMAIL', 'SYSTEM', 'PUSH');
CREATE TYPE "NotificationStatus" AS ENUM ('QUEUED', 'PROCESSING', 'SENT', 'DELIVERED', 'FAILED', 'CANCELLED');
CREATE TYPE "AssetKind" AS ENUM ('IMAGE', 'VIDEO', 'DOCUMENT', 'MEDICAL_FILE', 'USER_FILE');
CREATE TYPE "AssetStatus" AS ENUM ('PENDING', 'READY', 'QUARANTINED', 'DELETED');

CREATE TABLE "users" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "email" VARCHAR(320) NOT NULL UNIQUE,
  "password_hash" TEXT,
  "status" "UserStatus" NOT NULL DEFAULT 'PENDING_VERIFICATION',
  "email_verified_at" TIMESTAMPTZ(6),
  "last_login_at" TIMESTAMPTZ(6),
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "profiles" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "user_id" UUID NOT NULL UNIQUE REFERENCES "users"("id") ON DELETE CASCADE,
  "display_name" VARCHAR(160),
  "avatar_url" TEXT,
  "country" VARCHAR(2),
  "timezone" VARCHAR(100),
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "user_settings" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "user_id" UUID NOT NULL UNIQUE REFERENCES "users"("id") ON DELETE CASCADE,
  "language" VARCHAR(16) NOT NULL DEFAULT 'en',
  "locale" VARCHAR(32) NOT NULL DEFAULT 'en',
  "timezone" VARCHAR(100),
  "marketing_emails" BOOLEAN NOT NULL DEFAULT false,
  "system_notifications" BOOLEAN NOT NULL DEFAULT true,
  "push_notifications" BOOLEAN NOT NULL DEFAULT false,
  "preferences" JSONB NOT NULL DEFAULT '{}',
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "auth_identities" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "user_id" UUID NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
  "provider" "IdentityProvider" NOT NULL,
  "provider_subject" VARCHAR(320) NOT NULL,
  "verified_at" TIMESTAMPTZ(6),
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE ("provider", "provider_subject")
);

CREATE TABLE "sessions" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "user_id" UUID NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
  "refresh_token_hash" VARCHAR(128) NOT NULL,
  "status" "SessionStatus" NOT NULL DEFAULT 'ACTIVE',
  "device_id" VARCHAR(200) NOT NULL,
  "device_name" VARCHAR(200),
  "user_agent" TEXT,
  "ip_hash" VARCHAR(128) NOT NULL,
  "country" VARCHAR(2),
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "last_seen_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "expires_at" TIMESTAMPTZ(6) NOT NULL,
  "revoked_at" TIMESTAMPTZ(6),
  "rotated_from_id" UUID
);

CREATE TABLE "roles" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "key" VARCHAR(80) NOT NULL UNIQUE,
  "name" VARCHAR(120) NOT NULL,
  "description" TEXT,
  "system" BOOLEAN NOT NULL DEFAULT true
);

CREATE TABLE "permissions" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "key" VARCHAR(160) NOT NULL UNIQUE,
  "resource" VARCHAR(80) NOT NULL,
  "action" VARCHAR(80) NOT NULL,
  "description" TEXT,
  UNIQUE ("resource", "action")
);

CREATE TABLE "role_permissions" (
  "role_id" UUID NOT NULL REFERENCES "roles"("id") ON DELETE CASCADE,
  "permission_id" UUID NOT NULL REFERENCES "permissions"("id") ON DELETE CASCADE,
  "scope" VARCHAR(40) NOT NULL DEFAULT 'own',
  PRIMARY KEY ("role_id", "permission_id", "scope")
);

CREATE TABLE "user_roles" (
  "user_id" UUID NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
  "role_id" UUID NOT NULL REFERENCES "roles"("id") ON DELETE CASCADE,
  "granted_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "expires_at" TIMESTAMPTZ(6),
  PRIMARY KEY ("user_id", "role_id")
);

CREATE TABLE "verification_tokens" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "user_id" UUID NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
  "token_hash" VARCHAR(128) NOT NULL UNIQUE,
  "expires_at" TIMESTAMPTZ(6) NOT NULL,
  "used_at" TIMESTAMPTZ(6),
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "password_reset_tokens" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "user_id" UUID NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
  "token_hash" VARCHAR(128) NOT NULL UNIQUE,
  "expires_at" TIMESTAMPTZ(6) NOT NULL,
  "used_at" TIMESTAMPTZ(6),
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "feature_flags" (
  "key" VARCHAR(160) PRIMARY KEY,
  "enabled" BOOLEAN NOT NULL DEFAULT false,
  "environments" TEXT[] NOT NULL DEFAULT '{}',
  "countries" TEXT[] NOT NULL DEFAULT '{}',
  "locales" TEXT[] NOT NULL DEFAULT '{}',
  "rollout_percent" INTEGER NOT NULL DEFAULT 0 CHECK ("rollout_percent" BETWEEN 0 AND 100),
  "starts_at" TIMESTAMPTZ(6),
  "ends_at" TIMESTAMPTZ(6),
  "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "notifications" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "user_id" UUID REFERENCES "users"("id") ON DELETE CASCADE,
  "template_key" VARCHAR(160) NOT NULL,
  "locale" VARCHAR(32) NOT NULL DEFAULT 'en',
  "channels" "NotificationChannel"[] NOT NULL,
  "payload" JSONB NOT NULL DEFAULT '{}',
  "status" "NotificationStatus" NOT NULL DEFAULT 'QUEUED',
  "scheduled_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "idempotency_key" VARCHAR(160) NOT NULL UNIQUE,
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "stored_assets" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "owner_id" UUID REFERENCES "users"("id") ON DELETE SET NULL,
  "kind" "AssetKind" NOT NULL,
  "storage_key" TEXT NOT NULL UNIQUE,
  "mime_type" VARCHAR(200) NOT NULL,
  "bytes" BIGINT NOT NULL,
  "checksum" VARCHAR(128) NOT NULL,
  "region" VARCHAR(80) NOT NULL,
  "visibility" VARCHAR(40) NOT NULL DEFAULT 'private',
  "status" "AssetStatus" NOT NULL DEFAULT 'PENDING',
  "metadata" JSONB NOT NULL DEFAULT '{}',
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "deleted_at" TIMESTAMPTZ(6)
);

CREATE TABLE "audit_logs" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "actor_id" UUID REFERENCES "users"("id") ON DELETE SET NULL,
  "event" VARCHAR(160) NOT NULL,
  "resource" VARCHAR(160),
  "resource_id" VARCHAR(160),
  "request_id" VARCHAR(100),
  "ip_hash" VARCHAR(128),
  "metadata" JSONB NOT NULL DEFAULT '{}',
  "occurred_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX "users_status_created_idx" ON "users" ("status", "created_at");
CREATE INDEX "sessions_user_status_expiry_idx" ON "sessions" ("user_id", "status", "expires_at");
CREATE INDEX "sessions_expiry_idx" ON "sessions" ("expires_at");
CREATE INDEX "notifications_status_schedule_idx" ON "notifications" ("status", "scheduled_at");
CREATE INDEX "audit_logs_actor_time_idx" ON "audit_logs" ("actor_id", "occurred_at");
CREATE INDEX "audit_logs_event_time_idx" ON "audit_logs" ("event", "occurred_at");
