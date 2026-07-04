ALTER TYPE "IdentityProvider" ADD VALUE IF NOT EXISTS 'PHONE';
ALTER TYPE "IdentityProvider" ADD VALUE IF NOT EXISTS 'CUSTOM';
CREATE TYPE "DevicePlatform" AS ENUM ('WEB','IOS','ANDROID','TABLET','DESKTOP','UNKNOWN');
CREATE TYPE "ConsentStatus" AS ENUM ('GRANTED','DENIED','WITHDRAWN');
CREATE TYPE "FamilyInvitationStatus" AS ENUM ('PENDING','ACCEPTED','REJECTED','REVOKED','EXPIRED');

ALTER TABLE "users" ALTER COLUMN "email" DROP NOT NULL;
ALTER TABLE "users" ADD COLUMN "phone" VARCHAR(32);
ALTER TABLE "users" ADD COLUMN "phone_verified_at" TIMESTAMPTZ(6);
CREATE UNIQUE INDEX "users_phone_key" ON "users"("phone");

ALTER TABLE "profiles" ADD COLUMN "first_name" VARCHAR(100);
ALTER TABLE "profiles" ADD COLUMN "last_name" VARCHAR(100);

ALTER TABLE "sessions" ADD COLUMN "device_platform" "DevicePlatform" NOT NULL DEFAULT 'UNKNOWN';
ALTER TABLE "sessions" ADD COLUMN "browser" VARCHAR(120);
ALTER TABLE "sessions" ADD COLUMN "remember_me" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "sessions" ADD COLUMN "token_version" INTEGER NOT NULL DEFAULT 1;
ALTER TABLE "auth_identities" ADD COLUMN "provider_key" VARCHAR(100);
CREATE INDEX "auth_identities_provider_key_provider_subject_idx" ON "auth_identities"("provider_key","provider_subject");
CREATE TABLE "oauth_providers" (
  "key" VARCHAR(100) PRIMARY KEY, "name" VARCHAR(160) NOT NULL,
  "authorization_url" TEXT, "token_url" TEXT, "user_info_url" TEXT,
  "scopes" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[], "enabled" BOOLEAN NOT NULL DEFAULT false,
  "configuration" JSONB NOT NULL DEFAULT '{}'
);
CREATE INDEX "oauth_providers_enabled_name_idx" ON "oauth_providers"("enabled","name");

CREATE TABLE "permission_groups" (
  "id" UUID PRIMARY KEY, "key" VARCHAR(100) NOT NULL UNIQUE, "name" VARCHAR(160) NOT NULL, "description" TEXT
);
ALTER TABLE "permissions" ADD COLUMN "external_key" VARCHAR(160);
ALTER TABLE "permissions" ADD COLUMN "group_id" UUID REFERENCES "permission_groups"("id") ON DELETE SET NULL;
CREATE UNIQUE INDEX "permissions_external_key_key" ON "permissions"("external_key");

CREATE TABLE "phone_verification_tokens" (
  "id" UUID PRIMARY KEY, "user_id" UUID NOT NULL, "token_hash" VARCHAR(128) NOT NULL UNIQUE,
  "expires_at" TIMESTAMPTZ(6) NOT NULL, "used_at" TIMESTAMPTZ(6),
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX "phone_verification_tokens_user_id_expires_at_idx" ON "phone_verification_tokens"("user_id","expires_at");

CREATE TABLE "user_preferences" (
  "id" UUID PRIMARY KEY, "user_id" UUID NOT NULL UNIQUE REFERENCES "users"("id") ON DELETE CASCADE,
  "theme" VARCHAR(40) NOT NULL DEFAULT 'system', "language" VARCHAR(16) NOT NULL DEFAULT 'en',
  "notification_preferences" JSONB NOT NULL DEFAULT '{}', "email_preferences" JSONB NOT NULL DEFAULT '{}',
  "marketing_preferences" JSONB NOT NULL DEFAULT '{}', "privacy_preferences" JSONB NOT NULL DEFAULT '{}',
  "version" INTEGER NOT NULL DEFAULT 1, "updated_at" TIMESTAMPTZ(6) NOT NULL
);
CREATE INDEX "user_preferences_language_theme_idx" ON "user_preferences"("language","theme");

CREATE TABLE "user_devices" (
  "id" UUID PRIMARY KEY, "user_id" UUID NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
  "device_id" VARCHAR(200) NOT NULL, "platform" "DevicePlatform" NOT NULL DEFAULT 'UNKNOWN',
  "name" VARCHAR(200), "browser" VARCHAR(120), "push_token_hash" VARCHAR(128), "country" VARCHAR(2),
  "last_seen_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE UNIQUE INDEX "user_devices_user_id_device_id_key" ON "user_devices"("user_id","device_id");
CREATE INDEX "user_devices_user_id_last_seen_at_idx" ON "user_devices"("user_id","last_seen_at");

CREATE TABLE "user_security" (
  "id" UUID PRIMARY KEY, "user_id" UUID NOT NULL UNIQUE REFERENCES "users"("id") ON DELETE CASCADE,
  "token_version" INTEGER NOT NULL DEFAULT 1, "two_factor_enabled" BOOLEAN NOT NULL DEFAULT false,
  "authenticator_secret" TEXT, "backup_codes_hash" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "password_changed_at" TIMESTAMPTZ(6), "last_security_review_at" TIMESTAMPTZ(6)
);

CREATE TABLE "user_consents" (
  "id" UUID PRIMARY KEY, "user_id" UUID NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
  "purpose" VARCHAR(160) NOT NULL, "version" VARCHAR(80) NOT NULL, "status" "ConsentStatus" NOT NULL,
  "country" VARCHAR(2), "locale" VARCHAR(16) NOT NULL DEFAULT 'en', "evidence" JSONB NOT NULL DEFAULT '{}',
  "granted_at" TIMESTAMPTZ(6), "withdrawn_at" TIMESTAMPTZ(6),
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE UNIQUE INDEX "user_consents_user_id_purpose_version_key" ON "user_consents"("user_id","purpose","version");
CREATE INDEX "user_consents_purpose_status_created_at_idx" ON "user_consents"("purpose","status","created_at");

CREATE TABLE "login_history" (
  "id" UUID PRIMARY KEY, "user_id" UUID REFERENCES "users"("id") ON DELETE SET NULL,
  "identity_hash" VARCHAR(128) NOT NULL, "success" BOOLEAN NOT NULL, "device_id" VARCHAR(200),
  "platform" "DevicePlatform" NOT NULL DEFAULT 'UNKNOWN', "browser" VARCHAR(120), "ip_hash" VARCHAR(128),
  "country" VARCHAR(2), "risk_score" INTEGER NOT NULL DEFAULT 0, "failure_reason" VARCHAR(160),
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX "login_history_user_id_created_at_idx" ON "login_history"("user_id","created_at");
CREATE INDEX "login_history_identity_hash_success_created_at_idx" ON "login_history"("identity_hash","success","created_at");
CREATE INDEX "login_history_country_risk_score_created_at_idx" ON "login_history"("country","risk_score","created_at");

CREATE TABLE "failed_logins" (
  "id" UUID PRIMARY KEY, "identity_hash" VARCHAR(128) NOT NULL, "ip_hash" VARCHAR(128),
  "device_id" VARCHAR(200), "reason" VARCHAR(160) NOT NULL,
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX "failed_logins_identity_hash_created_at_idx" ON "failed_logins"("identity_hash","created_at");
CREATE INDEX "failed_logins_ip_hash_created_at_idx" ON "failed_logins"("ip_hash","created_at");

CREATE TABLE "trusted_devices" (
  "id" UUID PRIMARY KEY, "user_id" UUID NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
  "device_id" VARCHAR(200) NOT NULL, "name" VARCHAR(200),
  "trusted_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP, "expires_at" TIMESTAMPTZ(6),
  "last_used_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE UNIQUE INDEX "trusted_devices_user_id_device_id_key" ON "trusted_devices"("user_id","device_id");
CREATE INDEX "trusted_devices_expires_at_idx" ON "trusted_devices"("expires_at");

CREATE TABLE "blocked_devices" (
  "id" UUID PRIMARY KEY, "user_id" UUID REFERENCES "users"("id") ON DELETE CASCADE,
  "device_id" VARCHAR(200) NOT NULL, "reason" VARCHAR(200) NOT NULL, "blocked_by" UUID,
  "expires_at" TIMESTAMPTZ(6), "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX "blocked_devices_device_id_expires_at_idx" ON "blocked_devices"("device_id","expires_at");
CREATE INDEX "blocked_devices_user_id_created_at_idx" ON "blocked_devices"("user_id","created_at");

CREATE TABLE "family_invitations" (
  "id" UUID PRIMARY KEY, "family_id" UUID NOT NULL, "invited_by" UUID NOT NULL,
  "email" VARCHAR(320), "phone" VARCHAR(32), "target_user_id" UUID,
  "role" "FamilyMemberRole" NOT NULL, "permission" "FamilyPermissionLevel" NOT NULL DEFAULT 'VIEWER',
  "token_hash" VARCHAR(128) NOT NULL UNIQUE, "status" "FamilyInvitationStatus" NOT NULL DEFAULT 'PENDING',
  "expires_at" TIMESTAMPTZ(6) NOT NULL, "responded_at" TIMESTAMPTZ(6),
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX "family_invitations_family_id_status_created_at_idx" ON "family_invitations"("family_id","status","created_at");
CREATE INDEX "family_invitations_target_user_id_status_idx" ON "family_invitations"("target_user_id","status");
CREATE INDEX "family_invitations_email_status_idx" ON "family_invitations"("email","status");
CREATE INDEX "family_invitations_phone_status_idx" ON "family_invitations"("phone","status");

CREATE TABLE "languages" (
  "code" VARCHAR(16) PRIMARY KEY, "name" VARCHAR(120) NOT NULL, "native_name" VARCHAR(120) NOT NULL,
  "direction" VARCHAR(3) NOT NULL DEFAULT 'ltr', "active" BOOLEAN NOT NULL DEFAULT true,
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX "languages_active_name_idx" ON "languages"("active","name");
CREATE TABLE "countries" (
  "code" VARCHAR(2) PRIMARY KEY, "name" VARCHAR(160) NOT NULL, "region_code" VARCHAR(20),
  "active" BOOLEAN NOT NULL DEFAULT true, "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX "countries_region_code_active_idx" ON "countries"("region_code","active");
CREATE TABLE "regions" (
  "code" VARCHAR(20) PRIMARY KEY, "name" VARCHAR(160) NOT NULL, "parent_code" VARCHAR(20),
  "active" BOOLEAN NOT NULL DEFAULT true
);
CREATE INDEX "regions_parent_code_active_idx" ON "regions"("parent_code","active");
CREATE TABLE "currencies" (
  "code" VARCHAR(3) PRIMARY KEY, "name" VARCHAR(120) NOT NULL, "symbol" VARCHAR(16) NOT NULL,
  "minor_units" INTEGER NOT NULL DEFAULT 2, "active" BOOLEAN NOT NULL DEFAULT true
);
CREATE INDEX "currencies_active_name_idx" ON "currencies"("active","name");
CREATE TABLE "timezones" (
  "name" VARCHAR(100) PRIMARY KEY, "utc_offset" VARCHAR(8) NOT NULL, "region_code" VARCHAR(20),
  "active" BOOLEAN NOT NULL DEFAULT true
);
CREATE INDEX "timezones_region_code_active_idx" ON "timezones"("region_code","active");
CREATE TABLE "locales" (
  "code" VARCHAR(32) PRIMARY KEY, "language_code" VARCHAR(16) NOT NULL, "country_code" VARCHAR(2),
  "date_format" VARCHAR(80) NOT NULL, "number_format" VARCHAR(80) NOT NULL,
  "active" BOOLEAN NOT NULL DEFAULT true, "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX "locales_language_code_country_code_active_idx" ON "locales"("language_code","country_code","active");
CREATE TABLE "country_configurations" (
  "country_code" VARCHAR(2) PRIMARY KEY, "default_language" VARCHAR(16) NOT NULL,
  "supported_languages" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[], "currency_code" VARCHAR(3) NOT NULL,
  "timezone" VARCHAR(100) NOT NULL, "measurement_system" VARCHAR(20) NOT NULL,
  "date_format" VARCHAR(80) NOT NULL, "number_format" VARCHAR(80) NOT NULL,
  "phone_format" VARCHAR(120) NOT NULL, "region_code" VARCHAR(20) NOT NULL,
  "regulatory_config" JSONB NOT NULL DEFAULT '{}', "updated_at" TIMESTAMPTZ(6) NOT NULL
);
CREATE INDEX "country_configurations_region_code_default_language_idx" ON "country_configurations"("region_code","default_language");

CREATE TABLE "translation_namespaces" (
  "id" UUID PRIMARY KEY, "key" VARCHAR(160) NOT NULL UNIQUE, "description" TEXT
);
CREATE TABLE "translations" (
  "id" UUID PRIMARY KEY, "namespace_id" UUID NOT NULL REFERENCES "translation_namespaces"("id") ON DELETE CASCADE,
  "key" VARCHAR(300) NOT NULL, "locale" VARCHAR(32) NOT NULL, "value" JSONB NOT NULL,
  "status" VARCHAR(40) NOT NULL DEFAULT 'draft', "version" INTEGER NOT NULL DEFAULT 1,
  "updated_by" UUID, "updated_at" TIMESTAMPTZ(6) NOT NULL
);
CREATE UNIQUE INDEX "translations_namespace_id_key_locale_key" ON "translations"("namespace_id","key","locale");
CREATE INDEX "translations_locale_status_updated_at_idx" ON "translations"("locale","status","updated_at");
CREATE TABLE "translation_versions" (
  "id" UUID PRIMARY KEY, "namespace_id" UUID NOT NULL REFERENCES "translation_namespaces"("id") ON DELETE CASCADE,
  "version" INTEGER NOT NULL, "locale" VARCHAR(32) NOT NULL, "snapshot" JSONB NOT NULL,
  "published_by" UUID, "published_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE UNIQUE INDEX "translation_versions_namespace_id_version_locale_key" ON "translation_versions"("namespace_id","version","locale");
CREATE INDEX "translation_versions_locale_published_at_idx" ON "translation_versions"("locale","published_at");
CREATE TABLE "localized_content" (
  "id" UUID PRIMARY KEY, "content_type" VARCHAR(100) NOT NULL, "content_id" VARCHAR(200) NOT NULL,
  "field" VARCHAR(120) NOT NULL, "locale" VARCHAR(32) NOT NULL, "value" JSONB NOT NULL,
  "version" INTEGER NOT NULL DEFAULT 1, "updated_by" UUID, "updated_at" TIMESTAMPTZ(6) NOT NULL
);
CREATE UNIQUE INDEX "localized_content_content_type_content_id_field_locale_key" ON "localized_content"("content_type","content_id","field","locale");
CREATE INDEX "localized_content_content_type_locale_updated_at_idx" ON "localized_content"("content_type","locale","updated_at");
