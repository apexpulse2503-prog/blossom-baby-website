import { LegalService } from './legal.service';

describe('LegalService', () => {
  it('creates an immutable next version for CMS-editable localized legal content', async () => {
    const prisma = {
      legalDocumentRecord: { upsert: jest.fn().mockResolvedValue({ id: 'legal-1', slug: 'privacy' }) },
      legalDocumentVersion: { aggregate: jest.fn().mockResolvedValue({ _max: { version: 2 } }), create: jest.fn().mockResolvedValue({ id: 'version-3', version: 3 }) },
    };
    const service = new LegalService(prisma as never);
    await expect(service.upsert({ slug: 'privacy', locale: 'en', title: 'Privacy', content: { sections: [] }, publish: true }, 'admin-1')).resolves.toMatchObject({ version: { version: 3 } });
    expect(prisma.legalDocumentVersion.create).toHaveBeenCalledWith(expect.objectContaining({ data: expect.objectContaining({ version: 3, publishedAt: expect.any(Date) }) }));
  });
});
