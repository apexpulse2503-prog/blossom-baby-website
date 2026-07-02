export const assetKinds = [
  'image',
  'video',
  'pdf',
  'document',
  'audio',
  'article',
  'user-upload',
  'medical-file',
] as const;

export type AssetKind = (typeof assetKinds)[number];

export type StoredAsset = {
  id: string;
  tenantId?: string;
  ownerId?: string;
  kind: AssetKind;
  storageKey: string;
  mimeType: string;
  bytes: number;
  checksum: string;
  region: string;
  visibility: 'public' | 'private' | 'restricted';
  status: 'uploading' | 'processing' | 'ready' | 'quarantined' | 'deleted';
  metadata: Record<string, unknown>;
  createdAt: string;
};

export type AssetVariant = {
  assetId: string;
  name: string;
  storageKey: string;
  mimeType: string;
  width?: number;
  height?: number;
  bitrate?: number;
  bytes: number;
};

export interface FileStorage {
  createUpload(input: Pick<StoredAsset, 'kind' | 'mimeType' | 'visibility'>): Promise<{ assetId: string; uploadUrl: string }>;
  completeUpload(assetId: string, checksum: string): Promise<StoredAsset>;
  getSignedUrl(assetId: string, expiresInSeconds: number): Promise<string>;
  delete(assetId: string): Promise<void>;
}

export const mediaDeliveryPolicy = {
  cdn: true,
  imageFormats: ['avif', 'webp', 'jpeg'],
  imageWidths: [320, 640, 960, 1280, 1920, 2560],
  videoStreaming: ['hls', 'dash'],
  compression: true,
  originShield: true,
  regionalReplication: true,
  immutableAssetCachingSeconds: 31536000,
} as const;
