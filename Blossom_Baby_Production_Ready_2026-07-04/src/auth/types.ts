export const authenticationMethods = [
  'email-password',
  'google',
  'apple',
  'facebook',
  'phone-otp',
  'magic-link',
  'sso',
] as const;

export type AuthenticationMethod = (typeof authenticationMethods)[number];

export type AuthSession = {
  id: string;
  userId: string;
  tenantId?: string;
  method: AuthenticationMethod;
  assuranceLevel: 'aal1' | 'aal2' | 'aal3';
  createdAt: string;
  expiresAt: string;
  lastSeenAt: string;
  deviceId: string;
  ipHash: string;
  revokedAt?: string;
};

export type AuthIdentity = {
  id: string;
  userId: string;
  provider: AuthenticationMethod;
  providerSubject: string;
  verifiedAt?: string;
  createdAt: string;
};

export interface AuthenticationService {
  start(method: AuthenticationMethod, redirectUri?: string): Promise<{ challengeId: string }>;
  complete(challengeId: string, credential: string): Promise<AuthSession>;
  refresh(sessionId: string): Promise<AuthSession>;
  revoke(sessionId: string): Promise<void>;
  revokeAll(userId: string): Promise<void>;
}
