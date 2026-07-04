export type PlatformError = {
  code: string;
  message: string;
  status: number;
  retryable: boolean;
  requestId: string;
  traceId?: string;
  details?: Record<string, unknown>;
};

export type RecoveryAction =
  | { type: 'retry'; maximumAttempts: number }
  | { type: 'reload' }
  | { type: 'redirect'; destination: string }
  | { type: 'contact-support'; reference: string };

export interface ErrorReporter {
  capture(error: unknown, context: Record<string, unknown>): string;
}

export interface ErrorRecoveryPolicy {
  resolve(error: PlatformError): RecoveryAction[];
}

export const errorStatusPages = {
  notFound: 404,
  unauthorized: 401,
  forbidden: 403,
  rateLimited: 429,
  serverError: 500,
  unavailable: 503,
} as const;
