import { createLead } from '../crm/service';
import { leadTypes, type Lead, type LeadSubmission } from '../crm/types';

export type LeadValidationIssue = {
  field: string;
  code: 'required' | 'invalid' | 'too-long' | 'unsupported';
};

export type LeadValidationResult =
  | { valid: true; issues: [] }
  | { valid: false; issues: LeadValidationIssue[] };

export type LeadServiceResult =
  | { status: 'success'; lead: Lead }
  | { status: 'error'; code: 'validation' | 'submission'; issues: LeadValidationIssue[] };

export interface LeadService {
  validate(submission: LeadSubmission): LeadValidationResult;
  submitLead(submission: LeadSubmission): Promise<LeadServiceResult>;
  success(lead: Lead): LeadServiceResult;
  error(
    code: 'validation' | 'submission',
    issues?: LeadValidationIssue[],
  ): LeadServiceResult;
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function text(value: unknown) {
  return typeof value === 'string' ? value.trim() : '';
}

class DefaultLeadService implements LeadService {
  validate(submission: LeadSubmission): LeadValidationResult {
    const issues: LeadValidationIssue[] = [];
    const email = text(submission.email);
    const name = text(submission.fullName);
    const message = text(submission.attributes?.message);
    const company = text(submission.attributes?.company);

    if (!name) issues.push({ field: 'fullName', code: 'required' });
    else if (name.length > 120) issues.push({ field: 'fullName', code: 'too-long' });

    if (!email) issues.push({ field: 'email', code: 'required' });
    else if (email.length > 254) issues.push({ field: 'email', code: 'too-long' });
    else if (!emailPattern.test(email)) issues.push({ field: 'email', code: 'invalid' });

    if (!leadTypes.includes(submission.leadType)) {
      issues.push({ field: 'leadType', code: 'unsupported' });
    }
    if (!text(submission.sourceForm)) {
      issues.push({ field: 'sourceForm', code: 'required' });
    }
    if (submission.sourceForm === 'contact' && !message) {
      issues.push({ field: 'message', code: 'required' });
    }
    if (message.length > 5000) {
      issues.push({ field: 'message', code: 'too-long' });
    }
    if (
      submission.sourceForm === 'advertiser-media-kit' &&
      !company
    ) {
      issues.push({ field: 'company', code: 'required' });
    }

    return issues.length > 0
      ? { valid: false, issues }
      : { valid: true, issues: [] };
  }

  async submitLead(submission: LeadSubmission): Promise<LeadServiceResult> {
    const validation = this.validate(submission);
    if (!validation.valid) return this.error('validation', validation.issues);

    try {
      const lead = await createLead({
        ...submission,
        fullName: text(submission.fullName),
        email: text(submission.email).toLowerCase(),
      });
      return this.success(lead);
    } catch {
      return this.error('submission');
    }
  }

  success(lead: Lead): LeadServiceResult {
    return { status: 'success', lead };
  }

  error(
    code: 'validation' | 'submission',
    issues: LeadValidationIssue[] = [],
  ): LeadServiceResult {
    return { status: 'error', code, issues };
  }
}

export const leadService: LeadService = new DefaultLeadService();
