CREATE TABLE "webhook_events" (
    "id" UUID NOT NULL,
    "provider" VARCHAR(80) NOT NULL,
    "provider_event_id" VARCHAR(240) NOT NULL,
    "event_type" VARCHAR(160) NOT NULL,
    "payload" JSONB NOT NULL,
    "status" VARCHAR(40) NOT NULL DEFAULT 'received',
    "received_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "processed_at" TIMESTAMPTZ(6),

    CONSTRAINT "webhook_events_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "webhook_logs" (
    "id" UUID NOT NULL,
    "webhook_event_id" UUID,
    "level" VARCHAR(20) NOT NULL,
    "message" TEXT NOT NULL,
    "context" JSONB NOT NULL DEFAULT '{}',
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "webhook_logs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "webhook_signature_validations" (
    "id" UUID NOT NULL,
    "webhook_event_id" UUID,
    "provider" VARCHAR(80) NOT NULL,
    "valid" BOOLEAN NOT NULL,
    "algorithm" VARCHAR(80),
    "failure_reason" TEXT,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "webhook_signature_validations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "webhook_retries" (
    "id" UUID NOT NULL,
    "webhook_event_id" UUID NOT NULL,
    "attempt" INTEGER NOT NULL DEFAULT 0,
    "status" VARCHAR(40) NOT NULL DEFAULT 'queued',
    "next_attempt_at" TIMESTAMPTZ(6) NOT NULL,
    "error_message" TEXT,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "webhook_retries_pkey" PRIMARY KEY ("id")
);
CREATE INDEX "webhook_events_provider_status_received_at_idx" ON "webhook_events"("provider", "status", "received_at");

-- CreateIndex
CREATE UNIQUE INDEX "webhook_events_provider_provider_event_id_key" ON "webhook_events"("provider", "provider_event_id");

-- CreateIndex
CREATE INDEX "webhook_logs_webhook_event_id_created_at_idx" ON "webhook_logs"("webhook_event_id", "created_at");

-- CreateIndex
CREATE INDEX "webhook_signature_validations_provider_valid_created_at_idx" ON "webhook_signature_validations"("provider", "valid", "created_at");

-- CreateIndex
CREATE INDEX "webhook_retries_status_next_attempt_at_idx" ON "webhook_retries"("status", "next_attempt_at");

-- CreateIndex
CREATE INDEX "webhook_retries_webhook_event_id_attempt_idx" ON "webhook_retries"("webhook_event_id", "attempt");
