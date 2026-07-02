import { PaymentProvider } from '@prisma/client';
import { PaymentsService } from './payments.service';

describe('PaymentsService', () => {
  it('creates provider-neutral idempotent payment records', async () => {
    const prisma = {
      paymentTransaction: { upsert: jest.fn().mockResolvedValue({ id: 'payment-1' }) },
    };
    const service = new PaymentsService(prisma as never);
    await service.create('user-1', {
      provider: PaymentProvider.STRIPE,
      amount: 9.99,
      currency: 'usd',
      idempotencyKey: 'checkout-1',
    });
    expect(prisma.paymentTransaction.upsert).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { idempotencyKey: 'checkout-1' },
        create: expect.objectContaining({
          userId: 'user-1',
          currency: 'USD',
          status: 'CREATED',
        }),
      }),
    );
  });
});
