export default () => ({
  app: {
    name: process.env.APP_NAME ?? 'Blossom Baby API',
    environment: process.env.NODE_ENV ?? 'development',
    port: Number(process.env.PORT ?? 3000),
    url: process.env.APP_URL ?? process.env.API_ORIGIN ?? 'http://localhost:3000',
    prefix: process.env.API_PREFIX ?? 'api',
    version: process.env.API_VERSION ?? '1',
    webOrigins: (process.env.CORS_ORIGINS || process.env.WEB_ORIGINS || 'http://localhost:5173')
      .split(',')
      .map((origin) => origin.trim())
      .filter(Boolean),
    frontendUrl: process.env.FRONTEND_URL ?? process.env.PUBLIC_SITE_URL ?? process.env.WEB_ORIGINS?.split(',')[0] ?? 'http://localhost:5173',
    adminOrigin: process.env.ADMIN_ORIGIN ?? '',
    apiUrl: process.env.API_URL ?? process.env.API_ORIGIN ?? process.env.APP_URL ?? 'http://localhost:3000',
    trustProxy: process.env.TRUST_PROXY === 'true',
  },
  auth: {
    accessSecret: process.env.JWT_ACCESS_SECRET || process.env.JWT_SECRET,
    accessTtl: process.env.JWT_ACCESS_TTL ?? '15m',
    refreshDays: Number(process.env.REFRESH_TOKEN_TTL_DAYS ?? 30),
    rememberDays: Number(process.env.REMEMBER_ME_TTL_DAYS ?? 90),
    bcryptRounds: Number(process.env.PASSWORD_BCRYPT_ROUNDS ?? 12),
  },
  redis: {
    url: process.env.REDIS_URL,
    required: process.env.REDIS_REQUIRED === 'true',
  },
  queue: {
    enabled: process.env.QUEUE_ENABLED !== 'false',
    prefix: process.env.QUEUE_PREFIX ?? 'blossom',
    concurrency: Number(process.env.WORKER_CONCURRENCY ?? 5),
  },
  cache: {
    prefix: process.env.CACHE_PREFIX ?? 'blossom',
    defaultTtl: Number(process.env.CACHE_DEFAULT_TTL_SECONDS ?? 300),
  },
  swagger: {
    enabled: process.env.SWAGGER_ENABLED !== 'false',
    path: process.env.SWAGGER_PATH ?? 'docs',
  },
  social: {
    google: process.env.FEATURE_SOCIAL_GOOGLE === 'true',
    apple: process.env.FEATURE_SOCIAL_APPLE === 'true',
    facebook: process.env.FEATURE_SOCIAL_FACEBOOK === 'true',
    googleClientId: process.env.GOOGLE_CLIENT_ID,
    googleClientSecret: process.env.GOOGLE_CLIENT_SECRET,
    appleClientId: process.env.APPLE_CLIENT_ID,
    appleTeamId: process.env.APPLE_TEAM_ID,
    appleKeyId: process.env.APPLE_KEY_ID,
    applePrivateKey: process.env.APPLE_PRIVATE_KEY,
  },
  email: {
    provider: process.env.EMAIL_PROVIDER ?? 'console',
    from: process.env.EMAIL_FROM,
    adminRecipients: (process.env.ADMIN_NOTIFICATION_EMAILS ?? '')
      .split(',')
      .map((email) => email.trim())
      .filter(Boolean),
    resendKey: process.env.RESEND_API_KEY || process.env.RESEND_KEY || process.env.EMAIL_API_KEY || '',
    sendgridKey: process.env.SENDGRID_API_KEY || process.env.SENDGRID_KEY || process.env.EMAIL_API_KEY || '',
    smtp: {
      host: process.env.SMTP_HOST || '',
      port: Number(process.env.SMTP_PORT || 587),
      user: process.env.SMTP_USER || '',
      password: process.env.SMTP_PASSWORD || '',
    },
  },
  storage: {
    provider: process.env.STORAGE_PROVIDER ?? 'local',
    bucket: process.env.STORAGE_BUCKET,
    cdnUrl: process.env.STORAGE_CDN_URL,
    endpoint: process.env.STORAGE_ENDPOINT,
    region: process.env.STORAGE_REGION ?? 'local',
    localPath: process.env.STORAGE_LOCAL_PATH ?? './var/storage',
    awsAccessKeyId: process.env.AWS_ACCESS_KEY_ID || process.env.S3_ACCESS_KEY || '',
    awsSecretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || process.env.S3_SECRET_KEY || '',
    cloudflareAccountId: process.env.CLOUDFLARE_R2_ACCOUNT_ID || '',
    supabaseUrl: process.env.SUPABASE_URL || '',
    supabaseServiceKey: process.env.SUPABASE_SERVICE_KEY || '',
  },
  leia: {
    provider: process.env.LEIA_AI_PROVIDER ?? 'retrieval-fallback',
    model: process.env.LEIA_AI_MODEL ?? 'rules-v1',
    apiKey: process.env.LEIA_AI_API_KEY,
  },
  security: {
    dataEncryptionKey: process.env.DATA_ENCRYPTION_KEY || process.env.JWT_ACCESS_SECRET,
    loginWindowSeconds: Number(process.env.LOGIN_ATTEMPT_WINDOW_SECONDS ?? 900),
    loginMaxAttempts: Number(process.env.LOGIN_MAX_ATTEMPTS ?? 8),
    loginLockSeconds: Number(process.env.LOGIN_LOCK_SECONDS ?? 1800),
    recaptchaRequired: process.env.RECAPTCHA_REQUIRED === 'true',
    recaptchaSiteKey: process.env.RECAPTCHA_SITE_KEY || '',
    recaptchaSecret: process.env.RECAPTCHA_SECRET || '',
    crmSecret: process.env.CRM_SECRET || '',
    webhookSecret: process.env.WEBHOOK_SECRET || process.env.INTERNAL_WEBHOOK_SECRET || '',
  },
  observability: {
    dsn: process.env.OBSERVABILITY_DSN,
    otelEndpoint: process.env.OTEL_EXPORTER_OTLP_ENDPOINT,
    serviceVersion: process.env.APP_VERSION ?? 'development',
  },
  analytics: {
    ga4Id: process.env.GA_ID || process.env.GA4_MEASUREMENT_ID || '',
    gtmId: process.env.GTM_CONTAINER_ID || process.env.GTM_ID || '',
    metaPixelId: process.env.META_PIXEL_ID || '',
    linkedInPixelId: process.env.LINKEDIN_PARTNER_ID || process.env.LINKEDIN_PIXEL_ID || '',
    xPixelId: process.env.X_PIXEL_ID || '',
    cookiebotId: process.env.COOKIEBOT_ID || '',
  },
  webhooks: {
    stripeSecret: process.env.STRIPE_WEBHOOK_SECRET ?? '',
    paypalSecret: process.env.PAYPAL_WEBHOOK_SECRET ?? '',
    emailSecret: process.env.EMAIL_WEBHOOK_SECRET ?? '',
    internalSecret: process.env.INTERNAL_WEBHOOK_SECRET ?? '',
  },
  deployment: {
    commitSha: process.env.COMMIT_SHA ?? 'local',
    releaseId: process.env.RELEASE_ID ?? 'development',
  },
});
