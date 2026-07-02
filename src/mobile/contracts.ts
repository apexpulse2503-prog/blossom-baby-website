export type MobileClient = 'ios' | 'android' | 'tablet' | 'admin-mobile';

export type MobileApiCapabilities = {
  client: MobileClient;
  minimumVersion: string;
  currentVersion: string;
  authentication: string[];
  offlineSync: boolean;
  pushNotifications: boolean;
  deepLinks: boolean;
  backgroundRefresh: boolean;
};

export type SyncCursor = {
  cursor: string;
  generatedAt: string;
  hasMore: boolean;
};

export type MobileSyncEnvelope<T> = {
  data: T[];
  deletedIds: string[];
  sync: SyncCursor;
  serverTime: string;
};

export const mobileApiPolicy = {
  basePath: '/api/v1/mobile',
  jsonOnly: true,
  cursorPagination: true,
  idempotencyKeys: true,
  semanticErrorCodes: true,
  minimumSupportedVersions: true,
  backwardCompatibilityWindowMonths: 12,
} as const;
