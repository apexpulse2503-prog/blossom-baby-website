import { CrmService } from './crm.service';

describe('CrmService', () => {
  it('lists filtered leads with pagination', async () => {
    const prisma = {
      lead: {
        findMany: jest.fn().mockResolvedValue([{ id: 'lead-1' }]),
        count: jest.fn().mockResolvedValue(1),
      },
      $transaction: jest.fn((values: Promise<unknown>[]) => Promise.all(values)),
    };
    const service = new CrmService(prisma as never);
    const result = await service.list({
      page: 1,
      pageSize: 25,
      search: 'family',
    });
    expect(result.total).toBe(1);
    expect(result.items).toHaveLength(1);
    expect(prisma.lead.findMany).toHaveBeenCalled();
  });
});
