import { ConfigService } from '@nestjs/config';
import { hash } from 'bcryptjs';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  it('creates a remembered multi-device email session after valid login', async () => {
    const passwordHash = await hash('SecurePassword1', 10);
    const user = { id: 'user-1', email: 'parent@example.com', passwordHash, status: 'ACTIVE' };
    const prisma = {
      user: { update: jest.fn().mockResolvedValue(user) },
      auditLog: { create: jest.fn().mockResolvedValue({}) },
      loginHistory: {
        findFirst: jest.fn().mockResolvedValue(null),
        create: jest.fn().mockResolvedValue({}),
      },
      failedLogin: { create: jest.fn() },
      blockedDevice: { findFirst: jest.fn().mockResolvedValue(null) },
      userDevice: { upsert: jest.fn().mockResolvedValue({}) },
      session: { create: jest.fn().mockResolvedValue({ id: 'session-1' }) },
    };
    const serialized = { roles: ['parent'], permissions: ['profile:read'] };
    const users = {
      findAuthUserByEmail: jest.fn().mockResolvedValue(user),
      findAuthUserById: jest.fn().mockResolvedValue({ ...user, security: { tokenVersion: 1 } }),
      serialize: jest.fn().mockReturnValue(serialized),
    };
    const jwt = { signAsync: jest.fn().mockResolvedValue('access-token') };
    const config = {
      get: jest.fn((key: string, fallback: unknown) => {
        if (key === 'auth.rememberDays') return 90;
        return fallback;
      }),
    };
    const protection = {
      assertAllowed: jest.fn(),
      failure: jest.fn(),
      success: jest.fn(),
    };
    const service = new AuthService(
      prisma as never,
      users as never,
      jwt as never,
      config as unknown as ConfigService,
      protection as never,
    );
    const result = await service.login(
      { email: user.email, password: 'SecurePassword1', rememberMe: true },
      {
        deviceId: 'iphone-1',
        ipHash: 'ip',
        platform: 'IOS',
        browser: 'Safari',
      },
    );
    expect(result.accessToken).toBe('access-token');
    expect(prisma.session.create).toHaveBeenCalledWith({
      data: expect.objectContaining({ rememberMe: true, devicePlatform: 'IOS' }),
    });
  });
});
