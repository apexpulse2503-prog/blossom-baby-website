CREATE TYPE "AdvertisingType" AS ENUM ('PREMIUM_BANNER','NATIVE_AD','SPONSORED_CONTENT','HEALTHCARE_AD','VIDEO_AD','AI_SMART_AD','EMOTIONAL_AD','INTERACTIVE_AD','MARKETPLACE_RECOMMENDATION');
CREATE TYPE "CampaignStatus" AS ENUM ('DRAFT','PENDING','ACTIVE','PAUSED','COMPLETED','REJECTED','ARCHIVED');
CREATE TYPE "PlacementStatus" AS ENUM ('DRAFT','ACTIVE','PAUSED','ARCHIVED');
CREATE TYPE "CreativeType" AS ENUM ('IMAGE','VIDEO','HTML','NATIVE_CARD','SPONSORED_ARTICLE','SPONSORED_VIDEO','INTERACTIVE');
CREATE TYPE "ContentStatus" AS ENUM ('DRAFT','REVIEW','SCHEDULED','PUBLISHED','ARCHIVED');
CREATE TYPE "MediaType" AS ENUM ('IMAGE','VIDEO','AUDIO','DOCUMENT','PDF','MEDICAL_DOCUMENT');
CREATE TYPE "CmsPageStatus" AS ENUM ('DRAFT','REVIEW','SCHEDULED','PUBLISHED','ARCHIVED');
CREATE TYPE "AnalyticsEventType" AS ENUM ('ARTICLE_VIEW','VIDEO_VIEW','PODCAST_PLAY','AD_IMPRESSION','AD_CLICK');

CREATE TABLE "advertisers" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "business_account_id" UUID NOT NULL UNIQUE REFERENCES "business_accounts"("id") ON DELETE RESTRICT,
  "name" VARCHAR(240) NOT NULL,
  "status" VARCHAR(60) NOT NULL DEFAULT 'active',
  "billing_email" VARCHAR(320),
  "settings" JSONB NOT NULL DEFAULT '{}',
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "campaigns" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "advertiser_id" UUID NOT NULL REFERENCES "advertisers"("id") ON DELETE RESTRICT,
  "name" VARCHAR(240) NOT NULL,
  "description" TEXT,
  "campaign_type" "AdvertisingType" NOT NULL,
  "status" "CampaignStatus" NOT NULL DEFAULT 'DRAFT',
  "budget" DECIMAL(18,2) NOT NULL,
  "currency" VARCHAR(3) NOT NULL DEFAULT 'USD',
  "start_date" TIMESTAMPTZ(6),
  "end_date" TIMESTAMPTZ(6),
  "target_countries" TEXT[] NOT NULL DEFAULT '{}',
  "target_languages" TEXT[] NOT NULL DEFAULT '{}',
  "target_pages" TEXT[] NOT NULL DEFAULT '{}',
  "target_devices" TEXT[] NOT NULL DEFAULT '{}',
  "target_categories" TEXT[] NOT NULL DEFAULT '{}',
  "target_content_types" TEXT[] NOT NULL DEFAULT '{}',
  "targeting" JSONB NOT NULL DEFAULT '{}',
  "priority" INTEGER NOT NULL DEFAULT 0,
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "placements" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "name" VARCHAR(200) NOT NULL,
  "slug" VARCHAR(200) NOT NULL UNIQUE,
  "description" TEXT,
  "page" VARCHAR(200) NOT NULL,
  "section" VARCHAR(200),
  "type" "AdvertisingType" NOT NULL,
  "status" "PlacementStatus" NOT NULL DEFAULT 'DRAFT',
  "dimensions" JSONB NOT NULL DEFAULT '{}',
  "device_types" TEXT[] NOT NULL DEFAULT '{}',
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "creatives" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "campaign_id" UUID NOT NULL REFERENCES "campaigns"("id") ON DELETE CASCADE,
  "name" VARCHAR(240) NOT NULL,
  "type" "CreativeType" NOT NULL,
  "status" VARCHAR(60) NOT NULL DEFAULT 'draft',
  "asset_id" UUID,
  "headline" VARCHAR(300),
  "body" TEXT,
  "destination_url" TEXT,
  "html" TEXT,
  "metadata" JSONB NOT NULL DEFAULT '{}',
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "creative_placements" (
  "creative_id" UUID NOT NULL REFERENCES "creatives"("id") ON DELETE CASCADE,
  "placement_id" UUID NOT NULL REFERENCES "placements"("id") ON DELETE CASCADE,
  "weight" INTEGER NOT NULL DEFAULT 100,
  PRIMARY KEY ("creative_id","placement_id")
);

CREATE TABLE "campaign_metrics" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "campaign_id" UUID NOT NULL REFERENCES "campaigns"("id") ON DELETE CASCADE,
  "date" DATE NOT NULL,
  "country" VARCHAR(2),
  "language" VARCHAR(16),
  "device_type" VARCHAR(60),
  "impressions" BIGINT NOT NULL DEFAULT 0,
  "clicks" BIGINT NOT NULL DEFAULT 0,
  "conversions" BIGINT NOT NULL DEFAULT 0,
  "spend" DECIMAL(18,4) NOT NULL DEFAULT 0,
  UNIQUE ("campaign_id","date","country","language","device_type")
);

CREATE TABLE "media_assets" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "name" VARCHAR(240) NOT NULL,
  "slug" VARCHAR(240) NOT NULL UNIQUE,
  "type" "MediaType" NOT NULL,
  "mime_type" VARCHAR(200) NOT NULL,
  "size" BIGINT NOT NULL,
  "url" TEXT NOT NULL,
  "thumbnail" TEXT,
  "alt" VARCHAR(500),
  "title" VARCHAR(300),
  "description" TEXT,
  "provider" VARCHAR(80) NOT NULL DEFAULT 'local',
  "storage_key" TEXT,
  "metadata" JSONB NOT NULL DEFAULT '{}',
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "categories" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "name" VARCHAR(160) NOT NULL,
  "slug" VARCHAR(160) NOT NULL UNIQUE,
  "description" TEXT,
  "locale" VARCHAR(16) NOT NULL DEFAULT 'en',
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "tags" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "name" VARCHAR(160) NOT NULL,
  "slug" VARCHAR(160) NOT NULL UNIQUE,
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "seo_metadata" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "meta_title" VARCHAR(300),
  "meta_description" VARCHAR(500),
  "keywords" TEXT[] NOT NULL DEFAULT '{}',
  "canonical" TEXT,
  "open_graph" JSONB NOT NULL DEFAULT '{}',
  "structured_data" JSONB NOT NULL DEFAULT '{}'
);

CREATE TABLE "articles" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "title" VARCHAR(300) NOT NULL,
  "slug" VARCHAR(240) NOT NULL UNIQUE,
  "excerpt" TEXT,
  "content" TEXT NOT NULL,
  "locale" VARCHAR(16) NOT NULL DEFAULT 'en',
  "author_id" UUID REFERENCES "users"("id") ON DELETE SET NULL,
  "status" "ContentStatus" NOT NULL DEFAULT 'DRAFT',
  "featured_image_id" UUID REFERENCES "media_assets"("id") ON DELETE SET NULL,
  "seo_id" UUID UNIQUE REFERENCES "seo_metadata"("id") ON DELETE SET NULL,
  "featured" BOOLEAN NOT NULL DEFAULT false,
  "sponsored" BOOLEAN NOT NULL DEFAULT false,
  "sponsor_label" VARCHAR(240),
  "related_article_ids" TEXT[] NOT NULL DEFAULT '{}',
  "scheduled_at" TIMESTAMPTZ(6),
  "published_at" TIMESTAMPTZ(6),
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "videos" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "title" VARCHAR(300) NOT NULL,
  "slug" VARCHAR(240) NOT NULL UNIQUE,
  "description" TEXT,
  "locale" VARCHAR(16) NOT NULL DEFAULT 'en',
  "author_id" UUID REFERENCES "users"("id") ON DELETE SET NULL,
  "status" "ContentStatus" NOT NULL DEFAULT 'DRAFT',
  "thumbnail_id" UUID REFERENCES "media_assets"("id") ON DELETE SET NULL,
  "seo_id" UUID UNIQUE REFERENCES "seo_metadata"("id") ON DELETE SET NULL,
  "external_url" TEXT,
  "provider" VARCHAR(80) NOT NULL DEFAULT 'internal',
  "external_id" VARCHAR(240),
  "duration_seconds" INTEGER,
  "featured" BOOLEAN NOT NULL DEFAULT false,
  "scheduled_at" TIMESTAMPTZ(6),
  "published_at" TIMESTAMPTZ(6),
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "podcast_episodes" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "title" VARCHAR(300) NOT NULL,
  "slug" VARCHAR(240) NOT NULL UNIQUE,
  "description" TEXT,
  "locale" VARCHAR(16) NOT NULL DEFAULT 'en',
  "author_id" UUID REFERENCES "users"("id") ON DELETE SET NULL,
  "status" "ContentStatus" NOT NULL DEFAULT 'DRAFT',
  "audio_asset_id" UUID REFERENCES "media_assets"("id") ON DELETE SET NULL,
  "seo_id" UUID UNIQUE REFERENCES "seo_metadata"("id") ON DELETE SET NULL,
  "episode_number" INTEGER,
  "season_number" INTEGER,
  "duration_seconds" INTEGER,
  "featured" BOOLEAN NOT NULL DEFAULT false,
  "scheduled_at" TIMESTAMPTZ(6),
  "published_at" TIMESTAMPTZ(6),
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "cms_pages" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "name" VARCHAR(240) NOT NULL,
  "slug" VARCHAR(240) NOT NULL UNIQUE,
  "locale" VARCHAR(16) NOT NULL DEFAULT 'en',
  "status" "CmsPageStatus" NOT NULL DEFAULT 'DRAFT',
  "sections" JSONB NOT NULL DEFAULT '[]',
  "seo_id" UUID UNIQUE REFERENCES "seo_metadata"("id") ON DELETE SET NULL,
  "scheduled_at" TIMESTAMPTZ(6),
  "published_at" TIMESTAMPTZ(6),
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "faq_items" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "question" TEXT NOT NULL,
  "answer" TEXT NOT NULL,
  "category" VARCHAR(160),
  "locale" VARCHAR(16) NOT NULL DEFAULT 'en',
  "status" "ContentStatus" NOT NULL DEFAULT 'DRAFT',
  "sort_order" INTEGER NOT NULL DEFAULT 0,
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "article_categories" ("article_id" UUID REFERENCES "articles"("id") ON DELETE CASCADE, "category_id" UUID REFERENCES "categories"("id") ON DELETE CASCADE, PRIMARY KEY ("article_id","category_id"));
CREATE TABLE "article_tags" ("article_id" UUID REFERENCES "articles"("id") ON DELETE CASCADE, "tag_id" UUID REFERENCES "tags"("id") ON DELETE CASCADE, PRIMARY KEY ("article_id","tag_id"));
CREATE TABLE "video_categories" ("video_id" UUID REFERENCES "videos"("id") ON DELETE CASCADE, "category_id" UUID REFERENCES "categories"("id") ON DELETE CASCADE, PRIMARY KEY ("video_id","category_id"));
CREATE TABLE "video_tags" ("video_id" UUID REFERENCES "videos"("id") ON DELETE CASCADE, "tag_id" UUID REFERENCES "tags"("id") ON DELETE CASCADE, PRIMARY KEY ("video_id","tag_id"));
CREATE TABLE "podcast_categories" ("podcast_id" UUID REFERENCES "podcast_episodes"("id") ON DELETE CASCADE, "category_id" UUID REFERENCES "categories"("id") ON DELETE CASCADE, PRIMARY KEY ("podcast_id","category_id"));
CREATE TABLE "podcast_tags" ("podcast_id" UUID REFERENCES "podcast_episodes"("id") ON DELETE CASCADE, "tag_id" UUID REFERENCES "tags"("id") ON DELETE CASCADE, PRIMARY KEY ("podcast_id","tag_id"));

CREATE TABLE "content_metrics" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "event_type" "AnalyticsEventType" NOT NULL,
  "content_id" UUID,
  "campaign_id" UUID,
  "country" VARCHAR(2),
  "language" VARCHAR(16),
  "device_type" VARCHAR(60),
  "occurred_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "metadata" JSONB NOT NULL DEFAULT '{}'
);

CREATE INDEX "advertisers_status_created_idx" ON "advertisers" ("status","created_at");
CREATE INDEX "campaigns_advertiser_status_created_idx" ON "campaigns" ("advertiser_id","status","created_at");
CREATE INDEX "campaigns_type_status_idx" ON "campaigns" ("campaign_type","status");
CREATE INDEX "placements_page_section_status_idx" ON "placements" ("page","section","status");
CREATE INDEX "creatives_campaign_status_created_idx" ON "creatives" ("campaign_id","status","created_at");
CREATE INDEX "campaign_metrics_campaign_date_idx" ON "campaign_metrics" ("campaign_id","date");
CREATE INDEX "media_assets_type_created_idx" ON "media_assets" ("type","created_at");
CREATE INDEX "articles_status_published_idx" ON "articles" ("status","published_at");
CREATE INDEX "articles_locale_status_idx" ON "articles" ("locale","status");
CREATE INDEX "videos_status_published_idx" ON "videos" ("status","published_at");
CREATE INDEX "videos_locale_status_idx" ON "videos" ("locale","status");
CREATE INDEX "podcasts_status_published_idx" ON "podcast_episodes" ("status","published_at");
CREATE INDEX "podcasts_locale_status_idx" ON "podcast_episodes" ("locale","status");
CREATE INDEX "cms_pages_locale_status_published_idx" ON "cms_pages" ("locale","status","published_at");
CREATE INDEX "faq_items_locale_status_sort_idx" ON "faq_items" ("locale","status","sort_order");
CREATE INDEX "content_metrics_event_time_idx" ON "content_metrics" ("event_type","occurred_at");
CREATE INDEX "content_metrics_content_event_idx" ON "content_metrics" ("content_id","event_type");
CREATE INDEX "content_metrics_campaign_event_idx" ON "content_metrics" ("campaign_id","event_type");

INSERT INTO "roles" ("id","key","name","description","system")
VALUES
  (gen_random_uuid(),'content-manager','Content Manager','Content Manager platform role',true),
  (gen_random_uuid(),'editor','Editor','Editor platform role',true),
  (gen_random_uuid(),'ad-manager','Advertising Manager','Advertising Manager platform role',true),
  (gen_random_uuid(),'marketing-manager','Marketing Manager','Marketing Manager platform role',true)
ON CONFLICT ("key") DO NOTHING;

INSERT INTO "permissions" ("id","key","resource","action")
VALUES
  (gen_random_uuid(),'content:read','content','read'),
  (gen_random_uuid(),'content:create','content','create'),
  (gen_random_uuid(),'content:update','content','update'),
  (gen_random_uuid(),'content:publish','content','publish'),
  (gen_random_uuid(),'content:delete','content','delete'),
  (gen_random_uuid(),'media:manage','media','manage'),
  (gen_random_uuid(),'advertising:read','advertising','read'),
  (gen_random_uuid(),'advertising:create','advertising','create'),
  (gen_random_uuid(),'advertising:update','advertising','update'),
  (gen_random_uuid(),'advertising:approve','advertising','approve'),
  (gen_random_uuid(),'advertising:report','advertising','report')
ON CONFLICT ("key") DO NOTHING;

INSERT INTO "advertisers" ("id","business_account_id","name","status","billing_email")
SELECT gen_random_uuid(), ba."id", ba."company_name", 'pending', ba."email"
FROM "business_accounts" ba
WHERE ba."account_type" = 'ADVERTISER'
ON CONFLICT ("business_account_id") DO NOTHING;
