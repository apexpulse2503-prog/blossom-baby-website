import { ConfigService } from '@nestjs/config';
import { LoginProtectionService } from './login-protection.service';

describe('LoginProtectionService', () => {
  it('locks an identity after the configured number of failures', async () => {
    const values = new Map<string, unknown>();
    const redis = {
      get: jest.fn((key: string) => Promise.resolve(values.get(key) ?? null)),
      increment: jest.fn().mockResolvedValue(3),
      set: jest.fn((key: string, value: unknown) => {
        values.set(key, value);
        return Promise.resolve();
      }),
      delete: jest.fn().mockResolvedValue(undefined),
    };
    const events = { record: jest.fn().mockResolvedValue({ id: 'event-1' }) };
    const config = {
      get: jest.fn((key: string, fallback: unknown) =>
        key === 'security.loginMaxAttempts' ? 3 : fallback,
      ),
    };
    const service = new LoginProtectionService(
      redis as never,
      config as unknown as ConfigService,
      events as never,
    );
    await service.failure('user@example.com', 'ip-hash');
    expect(redis.set).toHaveBeenCalledWith(expect.stringContaining(':locked'), 3, 1800);
    await expect(service.assertAllowed('user@example.com', 'ip-hash')).rejects.toMatchObject({
      status: 429,
    });
  });
});
