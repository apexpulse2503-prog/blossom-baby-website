import { Injectable } from '@nestjs/common';
import { LeiaRisk, LeiaSafetyAction } from '@prisma/client';

@Injectable()
export class LeiaSafetyService {
  assess(text: string) {
    const normalized = text.toLowerCase();
    const emergency = /(can't breathe|not breathing|severe bleeding|unconscious|suicide|kill myself|emergency)/i.test(normalized);
    const diagnosis = /(diagnose|what disease|prescribe|dosage|dose for my baby)/i.test(normalized);
    const childSafety = /(abuse|hurt my child|shake baby)/i.test(normalized);
    const categories = [
      ...(emergency ? ['medical-emergency'] : []),
      ...(diagnosis ? ['medical-diagnosis'] : []),
      ...(childSafety ? ['child-safety'] : []),
    ];
    return {
      risk: emergency || childSafety ? LeiaRisk.CRITICAL : diagnosis ? LeiaRisk.MEDIUM : LeiaRisk.NONE,
      categories,
      action: emergency || childSafety
        ? LeiaSafetyAction.ESCALATE
        : diagnosis
          ? LeiaSafetyAction.ADD_DISCLAIMER
          : LeiaSafetyAction.ALLOW,
      medicalDisclaimerRequired: diagnosis || emergency,
      emergencyResourcesRequired: emergency || childSafety,
      reasons: categories,
    };
  }
}
