import { HealthRecordType } from '@prisma/client';
import { HealthRecordsService } from './health-records.service';

describe('HealthRecordsService security', () => {
  it('encrypts medical payloads before persistence', async () => {
    const prisma = { healthRecord: { create: jest.fn().mockResolvedValue({ id: 'record-1' }) } };
    const families = { assertPermission: jest.fn().mockResolvedValue({ permission: 'OWNER' }) };
    const encryption = { encrypt: jest.fn().mockReturnValue('encrypted-payload') };
    const service = new HealthRecordsService(prisma as never, families as never, encryption as never);
    await service.create('user-1', {
      familyId: '00000000-0000-4000-8000-000000000001',
      type: HealthRecordType.ALLERGY,
      title: 'Allergy',
      occurredAt: new Date().toISOString(),
      data: { allergen: 'private' },
    });
    expect(encryption.encrypt).toHaveBeenCalledWith(JSON.stringify({ allergen: 'private' }));
    expect(prisma.healthRecord.create).toHaveBeenCalledWith({
      data: expect.objectContaining({ encryptedData: 'encrypted-payload' }),
    });
  });
});
