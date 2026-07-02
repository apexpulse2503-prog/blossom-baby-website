import { CmsHardeningService } from './cms-hardening.service';
describe('CmsHardeningService', () => {
  it('increments revision versions and records audit evidence', async () => {
    const prisma = { contentRevision: { findFirst: jest.fn().mockResolvedValue({ version: 2 }), create: jest.fn().mockResolvedValue({ id: 'revision-3', version: 3 }) } };
    const audit = { record: jest.fn().mockResolvedValue({}) };
    const service = new CmsHardeningService(prisma as never, audit as never);
    const result = await service.saveRevision({ entityType: 'article', entityId: '398f87e5-fbdd-4f3f-a4e8-bcc0681b35f9', payload: { title: 'Updated' }, autosave: true }, 'user-1');
    expect(result.version).toBe(3);
    expect(audit.record).toHaveBeenCalledWith(expect.objectContaining({ event: 'cms.autosaved' }));
  });
});
