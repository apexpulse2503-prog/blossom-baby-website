import { ConfigService } from '@nestjs/config';
import { EncryptionService } from '../../common/security/encryption.service';
import { LeiaSafetyService } from './leia-safety.service';
import { LeiaService } from './leia.service';

describe('LeiaService', () => {
  it('stores encrypted messages and returns an emergency-safe response', async () => {
    const tx = {
      leiaMessage: {
        create: jest
          .fn()
          .mockResolvedValueOnce({ id: 'user-message' })
          .mockResolvedValueOnce({ id: 'leia-message' }),
      },
      leiaSafetyAssessment: { create: jest.fn().mockResolvedValue({}) },
      leiaConversation: { update: jest.fn().mockResolvedValue({}) },
    };
    const prisma = {
      leiaConversation: {
        create: jest.fn().mockResolvedValue({ id: 'conversation-1', sessionId: 'session-1' }),
      },
      $transaction: jest.fn((callback: (client: typeof tx) => unknown) => callback(tx)),
    };
    const config = {
      get: jest.fn((_key: string, fallback?: unknown) => fallback),
      getOrThrow: jest.fn().mockReturnValue('a-secure-test-key-with-more-than-32-characters'),
    } as unknown as ConfigService;
    const encryption = new EncryptionService(config);
    const service = new LeiaService(
      prisma as never,
      new LeiaSafetyService(),
      { search: jest.fn().mockResolvedValue([]) } as never,
      { generate: jest.fn() } as never,
      config,
      encryption,
    );
    const result = await service.chat({
      message: 'My baby is not breathing',
      sessionId: 'session-1',
      language: 'en',
    });
    expect(result.requiresProfessionalHelp).toBe(true);
    expect(result.text).toContain('emergency services');
    const firstCall = tx.leiaMessage.create.mock.calls.at(0);
    const stored = (firstCall?.at(0) as { data: { content: string } } | undefined)?.data.content ?? '';
    expect(stored).not.toContain('not breathing');
  });
});
