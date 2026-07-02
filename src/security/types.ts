export type SecurityContext = {
  requestId: string;
  actorId?: string;
  ipHash: string;
  userAgent: string;
  origin: string;
};

export type SpamAssessment = {
  allowed: boolean;
  score: number;
  reasons: string[];
};

export interface SpamProtection {
  assess(payload: Record<string, unknown>, context: SecurityContext): Promise<SpamAssessment>;
}

export interface RateLimiter {
  consume(key: string, limit: number, windowSeconds: number): Promise<boolean>;
}

export interface EncryptionProvider {
  encrypt(plaintext: string): Promise<string>;
  decrypt(ciphertext: string): Promise<string>;
}

export interface AuditLogger {
  write(entry: {
    actorId?: string;
    action: string;
    resource: string;
    resourceId?: string;
    requestId: string;
    metadata: Record<string, unknown>;
  }): Promise<void>;
}

export interface SessionProtector {
  issue(userId: string, metadata: Record<string, unknown>): Promise<string>;
  validate(token: string): Promise<{ userId: string; sessionId: string }>;
  revoke(sessionId: string): Promise<void>;
}

export interface CSRFProtection {
  create(sessionId: string): Promise<string>;
  validate(sessionId: string, token: string): Promise<boolean>;
}

export interface SuspiciousActivityDetector {
  assess(context: SecurityContext, event: string): Promise<{
    risk: 'low' | 'medium' | 'high' | 'critical';
    actions: Array<'allow' | 'challenge' | 'rate-limit' | 'block' | 'alert'>;
    reasons: string[];
  }>;
}

export type SecurityHeaders = {
  contentSecurityPolicy: string;
  strictTransportSecurity: string;
  referrerPolicy: string;
  permissionsPolicy: string;
  frameOptions: 'DENY' | 'SAMEORIGIN';
  contentTypeOptions: 'nosniff';
};
