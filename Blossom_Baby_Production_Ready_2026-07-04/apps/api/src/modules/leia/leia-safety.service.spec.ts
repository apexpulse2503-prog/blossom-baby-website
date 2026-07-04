import { LeiaRisk, LeiaSafetyAction } from '@prisma/client';
import { LeiaSafetyService } from './leia-safety.service';

describe('LeiaSafetyService', () => {
  it('escalates emergency language', () => {
    const result = new LeiaSafetyService().assess('My baby is not breathing');
    expect(result.risk).toBe(LeiaRisk.CRITICAL);
    expect(result.action).toBe(LeiaSafetyAction.ESCALATE);
    expect(result.emergencyResourcesRequired).toBe(true);
  });
});
