export type SessionContext = {
  deviceId: string;
  deviceName?: string;
  userAgent?: string;
  ipHash: string;
  country?: string;
  platform?: 'WEB' | 'IOS' | 'ANDROID' | 'TABLET' | 'DESKTOP' | 'UNKNOWN';
  browser?: string;
  rememberMe?: boolean;
};

export type JwtPayload = {
  sub: string;
  sid: string;
  email: string;
  roles: string[];
  permissions: string[];
  tokenVersion: number;
};
