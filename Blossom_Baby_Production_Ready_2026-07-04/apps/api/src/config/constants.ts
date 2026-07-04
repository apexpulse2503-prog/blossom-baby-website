export const SUPPORTED_LOCALES = ['en', 'ua', 'ru', 'pl', 'de', 'es'] as const;

export const PLATFORM_ROLES = [
  'guest',
  'user',
  'healthcare',
  'advertiser',
  'investor',
  'moderator',
  'administrator',
  'super-administrator',
] as const;

export const AUTH_SECURITY = {
  passwordMinimumLength: 12,
  accessTokenMinutes: 15,
  refreshTokenDays: 30,
  verificationTokenHours: 24,
  passwordResetMinutes: 30,
} as const;
