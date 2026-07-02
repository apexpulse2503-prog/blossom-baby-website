import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { randomUUID } from 'node:crypto';
import type { StorageProvider } from './storage.types';

@Injectable()
export class StorageService implements StorageProvider {
  constructor(private readonly config: ConfigService) {}

  createUpload(input: {
    ownerId?: string;
    kind: 'image' | 'video' | 'document' | 'medical-file' | 'user-file';
    mimeType: string;
    bytes: number;
  }) {
    const storageKey = `${input.kind}/${input.ownerId ?? 'anonymous'}/${randomUUID()}`;
    const expiresAt = new Date(Date.now() + 15 * 60_000).toISOString();
    return Promise.resolve({
      storageKey,
      uploadUrl: `${this.endpoint()}/upload/${encodeURIComponent(storageKey)}`,
      expiresAt,
    });
  }

  createDownload(storageKey: string) {
    const expiresAt = new Date(Date.now() + 15 * 60_000).toISOString();
    return Promise.resolve({
      downloadUrl: `${this.endpoint()}/download/${encodeURIComponent(storageKey)}`,
      expiresAt,
    });
  }

  delete(storageKey: string) {
    void storageKey;
    return Promise.resolve();
  }

  health() {
    const provider = this.config.get<string>('storage.provider', 'local');
    return Promise.resolve({
      status: provider === 'local' ? ('degraded' as const) : ('up' as const),
      provider,
      region: this.config.get<string>('storage.region', 'local'),
    });
  }

  private endpoint() {
    return (
      this.config.get<string>('storage.cdnUrl') ||
      this.config.get<string>('storage.endpoint') ||
      'http://localhost:3000/api/v1/storage'
    ).replace(/\/$/, '');
  }
}
