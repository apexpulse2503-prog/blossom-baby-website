# Storage configuration

Provider contracts cover AWS S3, Cloudflare R2, Supabase Storage, DigitalOcean Spaces and local development. Configure `STORAGE_PROVIDER`, bucket, endpoint, region and provider credentials in the server secret manager. Public delivery uses the approved CDN origin; private objects use short-lived signed upload/download URLs.

The storage contract includes checksums, MIME/size limits, malware-scan requirements, object versions, restore, cleanup, health, image AVIF/WebP/JPEG generation and MP4/WebM processing jobs. Provider adapters must implement `StorageAdapter`; media components never receive provider credentials.

Before activation test CORS, signed URL expiry, multipart upload, version restore, cache invalidation, lifecycle cleanup, CDN headers and provider outage behavior. Local storage is intentionally reported as degraded outside development.
