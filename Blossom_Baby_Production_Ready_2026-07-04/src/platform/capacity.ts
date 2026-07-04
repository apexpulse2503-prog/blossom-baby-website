export const scalabilityTargets = {
  registeredUsers: 10_000_000,
  countries: 100,
  monthlyPageViews: 100_000_000,
  monthlyMediaRequests: 1_000_000_000,
  partners: 10_000,
  advertisers: 10_000,
} as const;

export const scalingStrategy = {
  web: 'static-edge-cached',
  api: 'stateless-horizontal-autoscaling',
  database: 'connection-pooling-read-replicas-partitioning',
  analytics: 'append-only-ingestion-and-warehouse-aggregation',
  media: 'object-storage-global-cdn-adaptive-streaming',
  search: 'dedicated-index-with-locale-and-tenant-partitions',
  jobs: 'durable-queues-specialized-worker-pools',
  tenancy: 'shared-schema-with-tenant-keys-ready-for-dedicated-databases',
} as const;
