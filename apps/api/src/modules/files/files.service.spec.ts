import { ConfigService } from '@nestjs/config';
import { MediaType } from '@prisma/client';
import { FilesService } from './files.service';

describe('FilesService', () => {
  it('prepares local uploads with expiry and storage adapter metadata', () => {
    const config = {
      get: jest.fn((key: string, fallback?: string) =>
        key === 'app.url' ? 'http://localhost:3000' : fallback,
      ),
    };
    const service = new FilesService(config as unknown as ConfigService);
    const upload = service.prepareUpload({
      name: 'hero.webp',
      type: MediaType.IMAGE,
      mimeType: 'image/webp',
      size: 2048,
    });
    expect(upload.uploadUrl).toContain('/api/v1/files/uploads/');
    expect(upload.adapters).toContain('cloudflare-r2');
  });
});
