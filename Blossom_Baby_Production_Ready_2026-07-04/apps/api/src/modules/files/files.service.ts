import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { CreateUploadDto } from './dto/create-upload.dto';

@Injectable()
export class FilesService {
  constructor(private readonly config: ConfigService) {}

  prepareUpload(dto: CreateUploadDto) {
    const id = crypto.randomUUID();
    const provider = this.config.get<string>('storage.provider', 'local');
    const storageKey = `media/${new Date().toISOString().slice(0, 10)}/${id}`;
    return {
      id,
      provider,
      storageKey,
      uploadUrl:
        provider === 'local'
          ? `${this.config.get<string>('app.url')}/api/v1/files/uploads/${id}`
          : null,
      expiresAt: new Date(Date.now() + 15 * 60 * 1000).toISOString(),
      requirements: {
        mimeType: dto.mimeType,
        maxBytes: dto.size,
        checksumRequired: true,
        malwareScanRequired: true,
      },
      adapters: ['local', 's3-compatible', 'cloudflare-r2'],
    };
  }
}
