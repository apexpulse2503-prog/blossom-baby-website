import { IdentityPlatformService } from './identity-platform.service';

describe('IdentityPlatformService', () => {
  it('increments synchronized preference versions', async () => {
    const prisma = {
      userPreference: { upsert: jest.fn().mockResolvedValue({ id: 'pref-1', version: 2 }) },
    };
    const audit = { record: jest.fn().mockResolvedValue({}) };
    const service = new IdentityPlatformService(prisma as never, audit as never);
    await service.updatePreferences('user-1', { theme: 'dark', language: 'de' });
    expect(prisma.userPreference.upsert).toHaveBeenCalledWith(
      expect.objectContaining({
        update: expect.objectContaining({ version: { increment: 1 } }),
      }),
    );
    expect(audit.record).toHaveBeenCalledWith(expect.objectContaining({ event: 'identity.preferences_updated' }));
  });

  it('stores versioned consent and withdrawal evidence', async () => {
    const prisma = { userConsent: { upsert: jest.fn().mockResolvedValue({ id: 'consent-1' }) } };
    const service = new IdentityPlatformService(prisma as never, { record: jest.fn() } as never);
    await service.consent('user-1', { purpose: 'analytics', version: 'rc2-1', granted: false, locale: 'en', country: 'ua', evidence: { source: 'banner' } });
    expect(prisma.userConsent.upsert).toHaveBeenCalledWith(expect.objectContaining({
      where: { userId_purpose_version: { userId: 'user-1', purpose: 'analytics', version: 'rc2-1' } },
      create: expect.objectContaining({ status: 'DENIED', country: 'UA' }),
    }));
  });
});
