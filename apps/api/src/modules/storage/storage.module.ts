import { Module } from '@nestjs/common';
import { StorageService } from './storage.service';
import { STORAGE_PROVIDER } from './storage.types';

@Module({
  providers: [StorageService, { provide: STORAGE_PROVIDER, useExisting: StorageService }],
  exports: [StorageService, STORAGE_PROVIDER],
})
export class StorageModule {}
