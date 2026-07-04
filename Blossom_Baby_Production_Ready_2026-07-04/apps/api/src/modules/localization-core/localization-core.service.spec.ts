import { LocalizationCoreService } from './localization-core.service';

describe('LocalizationCoreService', () => {
  it('versions translation updates inside a namespace', async () => {
    const prisma = {
      translationNamespace: { upsert: jest.fn().mockResolvedValue({ id: 'ns-1' }) },
      translation: { upsert: jest.fn().mockResolvedValue({ id: 'tr-1' }) },
    };
    const audit = { record: jest.fn().mockResolvedValue({}) };
    const service = new LocalizationCoreService(prisma as never, audit as never);
    await service.upsertTranslation('admin-1', {
      namespace: 'forms',
      key: 'contact.submit',
      locale: 'de-DE',
      value: { text: 'Senden' },
    });
    expect(prisma.translation.upsert).toHaveBeenCalledWith(
      expect.objectContaining({
        update: expect.objectContaining({ version: { increment: 1 } }),
      }),
    );
  });
});
