export const apiVersions = ['v1'] as const;
export type ApiVersion = (typeof apiVersions)[number];

export type ApiProtocol = 'rest' | 'graphql';
export type AuthRequirement = 'public' | 'optional' | 'user' | 'partner' | 'admin';

export type ApiRouteDefinition = {
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  path: `/api/${ApiVersion}/${string}`;
  auth: AuthRequirement;
  rateLimitPolicy: string;
  cachePolicy: string;
  idempotent: boolean;
  owner: string;
};

export type ApiRequestContext = {
  requestId: string;
  version: ApiVersion;
  protocol: ApiProtocol;
  actorId?: string;
  tenantId?: string;
  locale: string;
  country?: string;
  traceId: string;
};

export type ApiResponse<T> =
  | { ok: true; data: T; requestId: string; cache?: 'hit' | 'miss' | 'bypass' }
  | { ok: false; error: { code: string; message: string; details?: unknown }; requestId: string };

export interface ApiGatewayMiddleware {
  authenticate(context: ApiRequestContext): Promise<void>;
  authorize(context: ApiRequestContext, route: ApiRouteDefinition): Promise<void>;
  rateLimit(context: ApiRequestContext, policy: string): Promise<void>;
  readCache<T>(context: ApiRequestContext, policy: string): Promise<T | null>;
  writeCache<T>(context: ApiRequestContext, policy: string, value: T): Promise<void>;
  log(context: ApiRequestContext, event: string, metadata?: Record<string, unknown>): void;
}

export const coreApiRoutes: ApiRouteDefinition[] = [
  { method: 'POST', path: '/api/v1/auth/sessions', auth: 'public', rateLimitPolicy: 'auth-strict', cachePolicy: 'none', idempotent: false, owner: 'authentication' },
  { method: 'GET', path: '/api/v1/users/me', auth: 'user', rateLimitPolicy: 'user-standard', cachePolicy: 'private-short', idempotent: true, owner: 'accounts' },
  { method: 'PATCH', path: '/api/v1/users/me', auth: 'user', rateLimitPolicy: 'user-standard', cachePolicy: 'none', idempotent: true, owner: 'accounts' },
  { method: 'POST', path: '/api/v1/leads', auth: 'public', rateLimitPolicy: 'public-forms', cachePolicy: 'none', idempotent: true, owner: 'crm' },
  { method: 'POST', path: '/api/v1/analytics/events', auth: 'optional', rateLimitPolicy: 'analytics-ingest', cachePolicy: 'none', idempotent: true, owner: 'analytics' },
  { method: 'GET', path: '/api/v1/search', auth: 'optional', rateLimitPolicy: 'search-standard', cachePolicy: 'public-short', idempotent: true, owner: 'search' },
  { method: 'GET', path: '/api/v1/media/assets', auth: 'optional', rateLimitPolicy: 'public-read', cachePolicy: 'cdn-long', idempotent: true, owner: 'media' },
  { method: 'GET', path: '/api/v1/settings/public', auth: 'public', rateLimitPolicy: 'public-read', cachePolicy: 'cdn-short', idempotent: true, owner: 'settings' },
  { method: 'GET', path: '/api/v1/notifications', auth: 'user', rateLimitPolicy: 'user-standard', cachePolicy: 'private-short', idempotent: true, owner: 'notifications' },
  { method: 'POST', path: '/api/v1/leia/chat', auth: 'optional', rateLimitPolicy: 'leia-conversation', cachePolicy: 'none', idempotent: true, owner: 'leia' },
  { method: 'GET', path: '/api/v1/leia/conversations/:id', auth: 'user', rateLimitPolicy: 'user-standard', cachePolicy: 'private-short', idempotent: true, owner: 'leia' },
  { method: 'GET', path: '/api/v1/leia/recommendations', auth: 'optional', rateLimitPolicy: 'leia-read', cachePolicy: 'private-short', idempotent: true, owner: 'leia' },
  { method: 'GET', path: '/api/v1/leia/search', auth: 'optional', rateLimitPolicy: 'search-standard', cachePolicy: 'public-short', idempotent: true, owner: 'leia' },
  { method: 'GET', path: '/api/v1/leia/memory', auth: 'user', rateLimitPolicy: 'user-standard', cachePolicy: 'private-short', idempotent: true, owner: 'leia' },
  { method: 'POST', path: '/api/v1/leia/voice/sessions', auth: 'user', rateLimitPolicy: 'leia-voice', cachePolicy: 'none', idempotent: true, owner: 'leia' },
  { method: 'POST', path: '/api/v1/launch/early-access', auth: 'public', rateLimitPolicy: 'public-forms', cachePolicy: 'none', idempotent: true, owner: 'launch' },
  { method: 'POST', path: '/api/v1/launch/early-access/confirm', auth: 'public', rateLimitPolicy: 'launch-confirmation', cachePolicy: 'none', idempotent: true, owner: 'launch' },
  { method: 'GET', path: '/api/v1/launch/waitlist/:id', auth: 'optional', rateLimitPolicy: 'launch-read', cachePolicy: 'private-short', idempotent: true, owner: 'launch' },
  { method: 'POST', path: '/api/v1/referrals/codes', auth: 'optional', rateLimitPolicy: 'referral-write', cachePolicy: 'none', idempotent: true, owner: 'growth' },
  { method: 'GET', path: '/api/v1/referrals/leaderboard', auth: 'public', rateLimitPolicy: 'launch-read', cachePolicy: 'public-short', idempotent: true, owner: 'growth' },
  { method: 'POST', path: '/api/v1/newsletters/subscriptions', auth: 'public', rateLimitPolicy: 'public-forms', cachePolicy: 'none', idempotent: true, owner: 'growth' },
  { method: 'POST', path: '/api/v1/partnerships', auth: 'public', rateLimitPolicy: 'public-forms', cachePolicy: 'none', idempotent: true, owner: 'partnerships' },
  { method: 'POST', path: '/api/v1/media-kits/downloads', auth: 'optional', rateLimitPolicy: 'media-kit-download', cachePolicy: 'none', idempotent: true, owner: 'partnerships' },
  { method: 'POST', path: '/api/v1/payments/intents', auth: 'user', rateLimitPolicy: 'payment-write', cachePolicy: 'none', idempotent: true, owner: 'payments' },
  { method: 'POST', path: '/api/v1/payments/subscriptions', auth: 'user', rateLimitPolicy: 'payment-write', cachePolicy: 'none', idempotent: true, owner: 'payments' },
  { method: 'GET', path: '/api/v1/admin/launch-dashboard', auth: 'admin', rateLimitPolicy: 'admin-read', cachePolicy: 'private-short', idempotent: true, owner: 'launch' },
  { method: 'GET', path: '/api/v1/admin/countries/:country/dashboard', auth: 'admin', rateLimitPolicy: 'admin-read', cachePolicy: 'private-short', idempotent: true, owner: 'growth' },
];

export const graphqlPreparation = {
  endpoint: '/api/graphql',
  enabled: false,
  persistedQueriesRequired: true,
  introspectionInProduction: false,
  maximumDepth: 10,
  maximumComplexity: 1000,
} as const;
