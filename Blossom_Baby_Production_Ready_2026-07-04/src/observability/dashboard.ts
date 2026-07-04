export type MonitoringPanel = {
  title: string;
  metrics: string[];
  thresholds: Record<string, number>;
};

export const monitoringDashboard: MonitoringPanel[] = [
  { title: 'Server Health', metrics: ['availability', 'cpu_percent', 'memory_percent', 'instance_count'], thresholds: { availability: 99.9, cpu_percent: 85, memory_percent: 85 } },
  { title: 'API Health', metrics: ['request_rate', 'error_rate', 'p50_ms', 'p95_ms', 'p99_ms'], thresholds: { error_rate: 1, p95_ms: 500 } },
  { title: 'Database Status', metrics: ['connections', 'replication_lag_seconds', 'slow_queries', 'storage_percent'], thresholds: { replication_lag_seconds: 30, storage_percent: 80 } },
  { title: 'Traffic', metrics: ['sessions', 'page_views', 'cdn_hit_ratio', 'origin_requests'], thresholds: { cdn_hit_ratio: 85 } },
  { title: 'Queues', metrics: ['queue_depth', 'oldest_job_seconds', 'retry_rate', 'dead_letter_count'], thresholds: { oldest_job_seconds: 300, dead_letter_count: 1 } },
  { title: 'Security', metrics: ['failed_logins', 'blocked_requests', 'high_risk_events', 'admin_exports'], thresholds: { high_risk_events: 1 } },
];
