import { environmentValidationSchema } from './environment.validation';

const valid = {
  DATABASE_URL: 'postgresql://user:password@localhost:5432/blossom',
  REDIS_URL: 'redis://localhost:6379',
  JWT_ACCESS_SECRET: 'a-secure-development-secret-with-32-chars',
  EMAIL_FROM: 'no-reply@example.com',
  STORAGE_BUCKET: 'test-bucket',
};

describe('environment validation', () => {
  it('accepts a complete configuration', () => {
    expect(environmentValidationSchema.validate(valid).error).toBeUndefined();
  });

  it('rejects weak signing secrets', () => {
    expect(
      environmentValidationSchema.validate({ ...valid, JWT_ACCESS_SECRET: 'short' }).error,
    ).toBeDefined();
  });

  it('fails fast when staging uses development-only provider modes', () => {
    expect(environmentValidationSchema.validate({ ...valid, NODE_ENV: 'staging' }).error).toBeDefined();
  });

  it('accepts an explicit production configuration without optional OAuth or payment providers', () => {
    const production = {
      ...valid,
      NODE_ENV: 'production',
      DATABASE_URL: 'postgresql://user:password@db.blossombaby.com:5432/blossom',
      REDIS_URL: 'rediss://cache.blossombaby.com:6379',
      APP_URL: 'https://api.blossombaby.com',
      API_URL: 'https://api.blossombaby.com',
      FRONTEND_URL: 'https://blossombaby.com',
      JWT_REFRESH_SECRET: 'a-separate-production-refresh-secret-32',
      EMAIL_PROVIDER: 'resend',
      RESEND_API_KEY: 'production-resend-key',
      STORAGE_PROVIDER: 'cloudflare-r2',
      CLOUDFLARE_R2_ACCOUNT_ID: 'production-account',
      AWS_ACCESS_KEY_ID: 'production-access-key',
      AWS_SECRET_ACCESS_KEY: 'production-secret-key',
    };
    expect(environmentValidationSchema.validate(production).error).toBeUndefined();
  });

  it('requires credentials only for explicitly enabled social login providers', () => {
    expect(environmentValidationSchema.validate({ ...valid, NODE_ENV: 'production', FEATURE_SOCIAL_GOOGLE: true }).error).toBeDefined();
  });
});
