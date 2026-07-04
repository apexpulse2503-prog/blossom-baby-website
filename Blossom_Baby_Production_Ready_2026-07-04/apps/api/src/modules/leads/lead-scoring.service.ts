import { Injectable } from '@nestjs/common';
import { FormType } from '@prisma/client';
import type { CreateFormSubmissionDto } from '../forms/dto/create-form-submission.dto';

@Injectable()
export class LeadScoringService {
  calculate(formType: FormType, input: CreateFormSubmissionDto) {
    const base: Record<FormType, number> = {
      EARLY_ACCESS: 20,
      NEWSLETTER: 12,
      CONTACT: 15,
      HEALTHCARE_PARTNER: 40,
      ADVERTISER: 40,
      INVESTOR: 45,
      PRESS: 25,
      PARTNER: 35,
      ASK_LEIA: 18,
      MEDIA_REQUEST: 25,
    };
    let score = base[formType];
    if (input.country) score += 5;
    if (input.company || input.attributes?.company) score += 10;
    if ((input.message?.trim().length ?? 0) >= 80) score += 10;
    if (input.sourcePage || input.landingPage) score += 3;
    if (input.utmSource || input.utm?.source) score += 5;
    if (input.role) score += 5;
    if (formType === FormType.HEALTHCARE_PARTNER && input.specialization) score += 10;
    if (formType === FormType.ADVERTISER && (input.budgetRange || input.attributes?.advertisingBudget)) score += 12;
    if (formType === FormType.INVESTOR && (input.investmentRange || input.attributes?.investmentSize)) score += 12;
    return Math.min(score, 100);
  }
}
