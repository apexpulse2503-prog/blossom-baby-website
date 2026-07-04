import { StorageService } from './storage.service';
describe('StorageService', () => {
  it('creates expiring provider-neutral object contracts', async () => {
    const config = { get: jest.fn((key:string, fallback?:unknown) => key === 'storage.endpoint' ? 'https://storage.example.invalid' : fallback) };
    const service = new StorageService(config as never);
    const upload = await service.createUpload({ ownerId: 'user-1', kind: 'image', mimeType: 'image/webp', bytes: 1024 });
    expect(upload.storageKey).toContain('image/user-1/');
    expect(upload.uploadUrl).toContain('https://storage.example.invalid/upload/');
    expect(new Date(upload.expiresAt).getTime()).toBeGreaterThan(Date.now());
  });
});
