export type CachePolicy = {
  key: string;
  scope: 'public' | 'private' | 'tenant';
  ttlSeconds: number;
  staleWhileRevalidateSeconds: number;
  tags: string[];
};

export const cachePolicies: CachePolicy[] = [
  { key: 'none', scope: 'private', ttlSeconds: 0, staleWhileRevalidateSeconds: 0, tags: [] },
  { key: 'public-short', scope: 'public', ttlSeconds: 60, staleWhileRevalidateSeconds: 300, tags: ['public'] },
  { key: 'cdn-short', scope: 'public', ttlSeconds: 300, staleWhileRevalidateSeconds: 3600, tags: ['cdn'] },
  { key: 'cdn-long', scope: 'public', ttlSeconds: 86400, staleWhileRevalidateSeconds: 604800, tags: ['cdn', 'media'] },
  { key: 'private-short', scope: 'private', ttlSeconds: 30, staleWhileRevalidateSeconds: 0, tags: ['private'] },
];

export interface DistributedCache {
  get<T>(key: string): Promise<T | null>;
  set<T>(key: string, value: T, policy: CachePolicy): Promise<void>;
  invalidate(tags: string[]): Promise<void>;
}
