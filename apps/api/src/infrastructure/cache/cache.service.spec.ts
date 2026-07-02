import { ConfigService } from '@nestjs/config';
import { CacheService } from './cache.service';

describe('CacheService', () => {
  it('uses namespaced keys and avoids repeated factory work', async () => {
    const redis = {
      get: jest.fn().mockResolvedValueOnce(null).mockResolvedValueOnce({ value: 1 }),
      set: jest.fn().mockResolvedValue(undefined),
      delete: jest.fn(),
      deleteByPrefix: jest.fn(),
    };
    const config = {
      get: jest.fn((key: string, fallback: unknown) =>
        key === 'cache.prefix' ? 'test' : fallback,
      ),
    };
    const service = new CacheService(redis as never, config as unknown as ConfigService);
    const factory = jest.fn().mockResolvedValue({ value: 1 });
    await service.remember('content', 'home', factory, 60);
    await service.remember('content', 'home', factory, 60);
    expect(redis.set).toHaveBeenCalledWith('test:content:home', { value: 1 }, 60);
    expect(factory).toHaveBeenCalledTimes(1);
  });
});
