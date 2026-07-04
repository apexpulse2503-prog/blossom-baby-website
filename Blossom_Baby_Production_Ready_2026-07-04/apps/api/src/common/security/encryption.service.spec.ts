import { ConfigService } from '@nestjs/config';
import { EncryptionService } from './encryption.service';

describe('EncryptionService', () => {
  it('encrypts and decrypts conversation content', () => {
    const service = new EncryptionService({
      getOrThrow: jest.fn().mockReturnValue('a-secure-test-key-with-more-than-32-characters'),
    } as unknown as ConfigService);
    const encrypted = service.encrypt('private question');
    expect(encrypted).not.toContain('private question');
    expect(service.decrypt(encrypted)).toBe('private question');
  });
});
