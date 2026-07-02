CREATE TABLE "legal_document_records" (
    "id" UUID NOT NULL,
    "slug" VARCHAR(160) NOT NULL,
    "status" VARCHAR(40) NOT NULL DEFAULT 'draft',
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "legal_document_records_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "legal_document_versions" (
    "id" UUID NOT NULL,
    "document_id" UUID NOT NULL,
    "locale" VARCHAR(32) NOT NULL,
    "version" INTEGER NOT NULL,
    "title" VARCHAR(300) NOT NULL,
    "description" TEXT,
    "content" JSONB NOT NULL,
    "seo" JSONB NOT NULL DEFAULT '{}',
    "published_at" TIMESTAMPTZ(6),
    "created_by" UUID,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "legal_document_versions_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "legal_document_records_slug_key" ON "legal_document_records"("slug");

-- CreateIndex
CREATE INDEX "legal_document_records_status_updated_at_idx" ON "legal_document_records"("status", "updated_at");

-- CreateIndex
CREATE INDEX "legal_document_versions_document_id_locale_published_at_idx" ON "legal_document_versions"("document_id", "locale", "published_at");

-- CreateIndex
CREATE UNIQUE INDEX "legal_document_versions_document_id_locale_version_key" ON "legal_document_versions"("document_id", "locale", "version");
