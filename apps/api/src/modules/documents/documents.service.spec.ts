import { DocumentType } from '@prisma/client';
import { DocumentsService } from './documents.service';

describe('DocumentsService integration contract', () => {
  it('creates the first immutable document version', async () => {
    const prisma = { familyDocument: { create: jest.fn().mockResolvedValue({ id: 'document-1' }) } };
    const families = { assertPermission: jest.fn().mockResolvedValue({ permission: 'OWNER' }) };
    const service = new DocumentsService(prisma as never, families as never);
    await service.create('user-1', {
      familyId: '00000000-0000-4000-8000-000000000001',
      type: DocumentType.MEDICAL,
      title: 'Result',
      assetId: '00000000-0000-4000-8000-000000000002',
      mimeType: 'application/pdf',
      bytes: 100,
    });
    expect(prisma.familyDocument.create).toHaveBeenCalledWith({
      data: expect.objectContaining({
        versions: { create: expect.objectContaining({ version: 1, bytes: 100n }) },
      }),
      include: { versions: true },
    });
  });
});
