import * as Joi from 'joi';

export const environmentValidationSchema = Joi.object({
  NODE_ENV: Joi.string().valid('development', 'test', 'staging', 'production').default('development'),
  PORT: Joi.number().port().default(3000),
  API_PREFIX: Joi.string().default('api'),
  API_VERSION: Joi.string().default('1'),
  APP_NAME: Joi.string().default('Blossom Baby API'),
  APP_URL: Joi.string().uri().default('http://localhost:3000'),
  API_URL: Joi.string().uri().default('http://localhost:3000'),
  FRONTEND_URL: Joi.string().uri().default('http://localhost:5173'),
  CORS_ORIGINS: Joi.string().allow('').default(''),
  WEB_ORIGINS: Joi.string().default('http://localhost:5173'),
  DATABASE_URL: Joi.string().uri({ scheme: ['postgresql', 'postgres'] }).required(),
  REDIS_URL: Joi.string().uri({ scheme: ['redis', 'rediss'] }).required(),
  REDIS_REQUIRED: Joi.boolean().truthy('true').falsy('false').default(false),
  QUEUE_ENABLED: Joi.boolean().truthy('true').falsy('false').default(true),
  QUEUE_PREFIX: Joi.string().default('blossom'),
  WORKER_CONCURRENCY: Joi.number().integer().min(1).max(100).default(5),
  CACHE_PREFIX: Joi.string().default('blossom'),
  CACHE_DEFAULT_TTL_SECONDS: Joi.number().integer().min(1).default(300),
  JWT_ACCESS_SECRET: Joi.string().min(32).required(),
  JWT_SECRET: Joi.string().allow('').default(''),
  JWT_REFRESH_SECRET: Joi.string().allow('').default(''),
  JWT_ACCESS_TTL: Joi.string().default('15m'),
  REFRESH_TOKEN_TTL_DAYS: Joi.number().integer().min(1).max(365).default(30),
  REMEMBER_ME_TTL_DAYS: Joi.number().integer().min(1).max(365).default(90),
  PASSWORD_BCRYPT_ROUNDS: Joi.number().integer().min(10).max(15).default(12),
  SWAGGER_ENABLED: Joi.boolean().truthy('true').falsy('false').default(true),
  SWAGGER_PATH: Joi.string().default('docs'),
  LOG_LEVEL: Joi.string().valid('error', 'warn', 'log', 'debug', 'verbose').default('log'),
  TRUST_PROXY: Joi.boolean().truthy('true').falsy('false').default(false),
  EMAIL_FROM: Joi.string().email().required(),
  EMAIL_PROVIDER: Joi.string().default('console'),
  EMAIL_API_KEY: Joi.string().allow('').default(''),
  RESEND_KEY: Joi.string().allow('').default(''),
  SENDGRID_KEY: Joi.string().allow('').default(''),
  RESEND_API_KEY: Joi.string().allow('').default(''),
  SENDGRID_API_KEY: Joi.string().allow('').default(''),
  SMTP_HOST: Joi.string().allow('').default(''),
  SMTP_PORT: Joi.number().port().allow('').default(''),
  SMTP_USER: Joi.string().allow('').default(''),
  SMTP_PASSWORD: Joi.string().allow('').default(''),
  ADMIN_NOTIFICATION_EMAILS: Joi.string().allow('').default(''),
  STORAGE_PROVIDER: Joi.string().valid('local', 'aws-s3', 'cloudflare-r2', 'r2', 'supabase', 'digitalocean-spaces', 'spaces', 's3-compatible').default('local'),
  STORAGE_BUCKET: Joi.string().required(),
  STORAGE_CDN_URL: Joi.string().uri().allow('').default(''),
  STORAGE_ENDPOINT: Joi.string().uri().allow('').default(''),
  STORAGE_REGION: Joi.string().default('local'),
  STORAGE_LOCAL_PATH: Joi.string().default('./var/storage'),
  FEATURE_SOCIAL_GOOGLE: Joi.boolean().truthy('true').falsy('false').default(false),
  FEATURE_SOCIAL_APPLE: Joi.boolean().truthy('true').falsy('false').default(false),
  FEATURE_SOCIAL_FACEBOOK: Joi.boolean().truthy('true').falsy('false').default(false),
  GOOGLE_CLIENT_ID: Joi.string().allow('').default(''),
  GOOGLE_CLIENT_SECRET: Joi.string().allow('').default(''),
  APPLE_CLIENT_ID: Joi.string().allow('').default(''),
  APPLE_TEAM_ID: Joi.string().allow('').default(''),
  APPLE_KEY_ID: Joi.string().allow('').default(''),
  APPLE_PRIVATE_KEY: Joi.string().allow('').default(''),
  STRIPE_SECRET_KEY: Joi.string().allow('').default(''),
  STRIPE_WEBHOOK_SECRET: Joi.string().allow('').default(''),
  PAYPAL_CLIENT_ID: Joi.string().allow('').default(''),
  PAYPAL_CLIENT_SECRET: Joi.string().allow('').default(''),
  PAYPAL_WEBHOOK_SECRET: Joi.string().allow('').default(''),
  EMAIL_WEBHOOK_SECRET: Joi.string().allow('').default(''),
  INTERNAL_WEBHOOK_SECRET: Joi.string().allow('').default(''),
  CRM_SECRET: Joi.string().allow('').default(''),
  WEBHOOK_SECRET: Joi.string().allow('').default(''),
  RECAPTCHA_REQUIRED: Joi.boolean().truthy('true').falsy('false').default(false),
  RECAPTCHA_SITE_KEY: Joi.string().allow('').default(''),
  RECAPTCHA_SECRET: Joi.string().allow('').default(''),
  GTM_ID: Joi.string().allow('').default(''),
  GTM_CONTAINER_ID: Joi.string().allow('').default(''),
  META_PIXEL_ID: Joi.string().allow('').default(''),
  LINKEDIN_PIXEL_ID: Joi.string().allow('').default(''),
  LINKEDIN_PARTNER_ID: Joi.string().allow('').default(''),
  X_PIXEL_ID: Joi.string().allow('').default(''),
  S3_ACCESS_KEY: Joi.string().allow('').default(''),
  S3_SECRET_KEY: Joi.string().allow('').default(''),
  S3_ENDPOINT: Joi.string().uri().allow('').default(''),
  AWS_ACCESS_KEY_ID: Joi.string().allow('').default(''),
  AWS_SECRET_ACCESS_KEY: Joi.string().allow('').default(''),
  CLOUDFLARE_R2_ACCOUNT_ID: Joi.string().allow('').default(''),
  SUPABASE_URL: Joi.string().uri().allow('').default(''),
  SUPABASE_SERVICE_KEY: Joi.string().allow('').default(''),
  SESSION_SECRET: Joi.string().allow('').default(''),
  COOKIEBOT_ID: Joi.string().allow('').default(''),
  SUPER_ADMIN_EMAIL: Joi.string().email().allow('').default(''),
  SUPER_ADMIN_PASSWORD: Joi.string().min(16).allow('').default(''),
  API_ORIGIN: Joi.string().uri().allow('').default(''),
  ADMIN_ORIGIN: Joi.string().uri().allow('').default(''),
  PUBLIC_SITE_URL: Joi.string().uri().allow('').default(''),
  S3_PUBLIC_URL: Joi.string().uri().allow('').default(''),
  SENTRY_DSN: Joi.string().uri().allow('').default(''),
  POSTHOG_KEY: Joi.string().allow('').default(''),
  GA4_MEASUREMENT_ID: Joi.string().allow('').default(''),
  GA_ID: Joi.string().allow('').default(''),
  LEIA_AI_PROVIDER: Joi.string().default('retrieval-fallback'),
  LEIA_AI_MODEL: Joi.string().default('rules-v1'),
  LEIA_AI_API_KEY: Joi.string().allow('').default(''),
  DATA_ENCRYPTION_KEY: Joi.string().min(32).allow('').default(''),
  LOGIN_ATTEMPT_WINDOW_SECONDS: Joi.number().integer().min(60).default(900),
  LOGIN_MAX_ATTEMPTS: Joi.number().integer().min(3).max(100).default(8),
  LOGIN_LOCK_SECONDS: Joi.number().integer().min(60).default(1800),
  OBSERVABILITY_DSN: Joi.string().allow('').default(''),
  OTEL_EXPORTER_OTLP_ENDPOINT: Joi.string().uri().allow('').default(''),
  APP_VERSION: Joi.string().default('development'),
  COMMIT_SHA: Joi.string().default('local'),
  RELEASE_ID: Joi.string().default('development'),
}).custom((value: Record<string, unknown>, helpers: Joi.CustomHelpers) => {
  const environment = String(value.NODE_ENV);
  if (!['staging', 'production'].includes(environment)) return value;
  const required = ['DATABASE_URL', 'REDIS_URL', 'JWT_ACCESS_SECRET', 'JWT_REFRESH_SECRET', 'APP_URL', 'API_URL', 'FRONTEND_URL'];
  const placeholder = (input: unknown) => typeof input !== 'string' || !input.trim() || /inject-from|example\.invalid|replace-with|localhost|127\.0\.0\.1/i.test(input);
  for (const key of required) {
    if (placeholder(value[key])) return helpers.error('any.invalid');
  }
  if (String(value.EMAIL_PROVIDER).toLowerCase() === 'console') return helpers.error('any.invalid');
  const emailProvider = String(value.EMAIL_PROVIDER).toLowerCase();
  if (emailProvider === 'resend' && placeholder(value.RESEND_API_KEY) && placeholder(value.RESEND_KEY) && placeholder(value.EMAIL_API_KEY)) {
    return helpers.error('any.invalid');
  }
  if (emailProvider === 'sendgrid' && placeholder(value.SENDGRID_API_KEY) && placeholder(value.SENDGRID_KEY) && placeholder(value.EMAIL_API_KEY)) {
    return helpers.error('any.invalid');
  }
  if (emailProvider === 'smtp' && ['SMTP_HOST', 'SMTP_USER', 'SMTP_PASSWORD'].some((key) => placeholder(value[key]))) {
    return helpers.error('any.invalid');
  }
  if (String(value.STORAGE_PROVIDER).toLowerCase() === 'local') return helpers.error('any.invalid');
  const provider = String(value.STORAGE_PROVIDER).toLowerCase();
  const accessKeyMissing = placeholder(value.AWS_ACCESS_KEY_ID) && placeholder(value.S3_ACCESS_KEY);
  const secretKeyMissing = placeholder(value.AWS_SECRET_ACCESS_KEY) && placeholder(value.S3_SECRET_KEY);
  if (['aws-s3', 's3-compatible'].includes(provider) && (accessKeyMissing || secretKeyMissing)) return helpers.error('any.invalid');
  if (['cloudflare-r2', 'r2'].includes(provider) && (placeholder(value.CLOUDFLARE_R2_ACCOUNT_ID) || accessKeyMissing || secretKeyMissing)) return helpers.error('any.invalid');
  if (provider === 'supabase' && (placeholder(value.SUPABASE_URL) || placeholder(value.SUPABASE_SERVICE_KEY))) return helpers.error('any.invalid');
  if (['digitalocean-spaces', 'spaces'].includes(provider) && (placeholder(value.STORAGE_ENDPOINT) || accessKeyMissing || secretKeyMissing)) return helpers.error('any.invalid');
  if (value.FEATURE_SOCIAL_GOOGLE === true && (placeholder(value.GOOGLE_CLIENT_ID) || placeholder(value.GOOGLE_CLIENT_SECRET))) return helpers.error('any.invalid');
  if (value.FEATURE_SOCIAL_APPLE === true && ['APPLE_CLIENT_ID', 'APPLE_TEAM_ID', 'APPLE_KEY_ID', 'APPLE_PRIVATE_KEY'].some((key) => placeholder(value[key]))) return helpers.error('any.invalid');
  if (value.RECAPTCHA_REQUIRED === true && (placeholder(value.RECAPTCHA_SITE_KEY) || placeholder(value.RECAPTCHA_SECRET))) return helpers.error('any.invalid');
  return value;
});
