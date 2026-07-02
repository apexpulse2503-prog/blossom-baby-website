export type DownloadAsset = {
  id: 'press-kit' | 'brand-assets' | 'investor-assets' | 'media-downloads';
  preview: string;
  file: string | null;
  status: 'preview-only' | 'ready';
  metadata: { expectedFile: string; mimeType: string; icon: 'press' | 'brand' | 'investor' | 'media' };
};

export const downloadRegistry: Record<DownloadAsset['id'], DownloadAsset> = {
  'press-kit': { id: 'press-kit', preview: '/press/company-overview.jpg', file: null, status: 'preview-only', metadata: { expectedFile: '/press/blossom-baby-press-kit.zip', mimeType: 'application/zip', icon: 'press' } },
  'brand-assets': { id: 'brand-assets', preview: '/brand/blossom-baby-mark.svg', file: null, status: 'preview-only', metadata: { expectedFile: '/brand/blossom-baby-brand-assets.zip', mimeType: 'application/zip', icon: 'brand' } },
  'investor-assets': { id: 'investor-assets', preview: '/investors/deck-preview.jpg', file: null, status: 'preview-only', metadata: { expectedFile: '/investors/blossom-baby-investor-package.pdf', mimeType: 'application/pdf', icon: 'investor' } },
  'media-downloads': { id: 'media-downloads', preview: '/press/leia-business.jpg', file: null, status: 'preview-only', metadata: { expectedFile: '/media-kit/blossom-baby-media-kit.pdf', mimeType: 'application/pdf', icon: 'media' } },
};

export function getDownloadState(asset: DownloadAsset) {
  return asset.status === 'ready' && asset.file?.startsWith('/') ? 'ready' : 'request';
}
