CREATE TABLE "content_revisions" (
  "id" UUID NOT NULL,
  "entity_type" VARCHAR(80) NOT NULL,
  "entity_id" UUID NOT NULL,
  "version" INTEGER NOT NULL,
  "payload" JSONB NOT NULL,
  "locale" VARCHAR(16) NOT NULL DEFAULT 'en',
  "autosave" BOOLEAN NOT NULL DEFAULT false,
  "created_by" UUID,
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "content_revisions_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "content_revisions_entity_type_entity_id_version_key" ON "content_revisions"("entity_type", "entity_id", "version");
CREATE INDEX "content_revisions_entity_type_entity_id_created_at_idx" ON "content_revisions"("entity_type", "entity_id", "created_at");

CREATE TABLE "content_locks" (
  "id" UUID NOT NULL,
  "entity_type" VARCHAR(80) NOT NULL,
  "entity_id" UUID NOT NULL,
  "owner_id" UUID NOT NULL,
  "expires_at" TIMESTAMPTZ(6) NOT NULL,
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL,
  CONSTRAINT "content_locks_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "content_locks_entity_type_entity_id_key" ON "content_locks"("entity_type", "entity_id");
CREATE INDEX "content_locks_expires_at_idx" ON "content_locks"("expires_at");
