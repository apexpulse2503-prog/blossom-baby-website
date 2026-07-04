export const STORAGE_PROVIDER = Symbol('STORAGE_PROVIDER');
export type StorageProviderKind = 'local' | 'aws-s3' | 'cloudflare-r2' | 'supabase' | 'digitalocean-spaces';
export type StorageObjectVersion = { storageKey: string; versionId: string; checksum: string; createdAt: string };

export interface StorageAdapter {
  readonly kind: StorageProviderKind;
  createSignedUpload(input: { storageKey: string; mimeType: string; bytes: number; checksum: string; expiresInSeconds: number }): Promise<{ url: string; headers: Record<string,string>; expiresAt: string }>;
  createSignedDownload(storageKey: string, expiresInSeconds: number): Promise<{ url: string; expiresAt: string }>;
  versions(storageKey: string): Promise<StorageObjectVersion[]>;
  restore(storageKey: string, versionId: string): Promise<void>;
  delete(storageKey: string): Promise<void>;
  health(): Promise<{ status: 'up'|'degraded'|'down'; latencyMs?: number }>;
}

export interface MediaProcessingContract {
  optimizeImage(input: { storageKey:string; formats:Array<'avif'|'webp'|'jpeg'>; widths:number[] }): Promise<{ jobId:string }>;
  optimizeVideo(input: { storageKey:string; formats:Array<'webm'|'mp4'>; profiles:string[]; captions?:string[] }): Promise<{ jobId:string }>;
  cleanup(input: { olderThan:string; prefixes:string[]; dryRun:boolean }): Promise<{ jobId:string }>;
}

export interface StorageProvider {
  createUpload(input: {
    ownerId?: string;
    kind: 'image' | 'video' | 'document' | 'medical-file' | 'user-file';
    mimeType: string;
    bytes: number;
  }): Promise<{ storageKey: string; uploadUrl: string; expiresAt: string }>;
  createDownload(storageKey: string): Promise<{ downloadUrl: string; expiresAt: string }>;
  delete(storageKey: string): Promise<void>;
  health(): Promise<{ status: 'up' | 'degraded'; provider: string; region: string }>;
}
