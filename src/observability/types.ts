export type LogCategory =
  | 'error'
  | 'api'
  | 'authentication'
  | 'security'
  | 'email'
  | 'system';

export type StructuredLog = {
  timestamp: string;
  level: 'debug' | 'info' | 'warn' | 'error' | 'fatal';
  category: LogCategory;
  service: string;
  environment: string;
  message: string;
  requestId?: string;
  traceId?: string;
  actorId?: string;
  tenantId?: string;
  metadata: Record<string, unknown>;
};

export type ServiceHealth = {
  service: string;
  status: 'healthy' | 'degraded' | 'unhealthy';
  responseTimeMs: number;
  checkedAt: string;
  dependencies: Record<string, 'up' | 'degraded' | 'down'>;
};

export type PlatformMetrics = {
  requestRate: number;
  errorRate: number;
  p50ResponseMs: number;
  p95ResponseMs: number;
  p99ResponseMs: number;
  activeUsers: number;
  queueDepth: number;
  databaseConnections: number;
  cpuPercent: number;
  memoryPercent: number;
};

export interface ObservabilityProvider {
  log(entry: StructuredLog): void;
  metric(name: string, value: number, tags?: Record<string, string>): void;
  trace<T>(name: string, operation: () => Promise<T>): Promise<T>;
  health(): Promise<ServiceHealth>;
}
