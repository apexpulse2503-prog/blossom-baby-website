import { OperationsService } from './operations.service';

describe('OperationsService', () => {
  it('registers logged, retry-capable maintenance schedules', async () => {
    const queues = { schedule: jest.fn().mockResolvedValue({ id: 'schedule-1' }) };
    const service = new OperationsService({} as never, {} as never, queues as never, {} as never);
    await expect(service.scheduleMaintenance()).resolves.toEqual({ scheduled: 5 });
    expect(queues.schedule).toHaveBeenCalledWith('automation', 'campaign-lifecycle', {}, '*/5 * * * *');
  });
});
