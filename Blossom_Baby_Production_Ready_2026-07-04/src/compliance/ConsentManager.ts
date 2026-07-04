import {
  consentPolicyVersion,
  consentStorageKey,
  requiredConsentPurposes,
} from './config';
import {
  consentPurposes,
  type ConsentRecord,
  type ConsentStatus,
  type ConsentUpdate,
} from './types';

const emptyDecision = () => ({
  status: 'unset' as ConsentStatus,
  updatedAt: null,
});

export function createConsentRecord(locale: string): ConsentRecord {
  const decisions = Object.fromEntries(
    consentPurposes.map((purpose) => [
      purpose,
      requiredConsentPurposes.includes(purpose)
        ? { status: 'granted', updatedAt: new Date().toISOString() }
        : emptyDecision(),
    ]),
  ) as ConsentRecord['decisions'];

  return {
    version: consentPolicyVersion,
    locale,
    decisions,
  };
}

export function readConsent(locale: string): ConsentRecord {
  if (typeof window === 'undefined') return createConsentRecord(locale);

  try {
    const stored = window.localStorage.getItem(consentStorageKey);
    if (!stored) return createConsentRecord(locale);
    const parsed = JSON.parse(stored) as ConsentRecord;
    if (parsed.version !== consentPolicyVersion) return createConsentRecord(locale);
    return parsed;
  } catch {
    return createConsentRecord(locale);
  }
}

export function updateConsent(
  record: ConsentRecord,
  updates: ConsentUpdate,
): ConsentRecord {
  const updatedAt = new Date().toISOString();
  const next: ConsentRecord = {
    ...record,
    decisions: { ...record.decisions },
  };

  Object.entries(updates).forEach(([purpose, status]) => {
    if (!status || purpose === 'essential') return;
    next.decisions[purpose as keyof ConsentRecord['decisions']] = {
      status,
      updatedAt,
    };
  });

  return next;
}

export function persistConsent(record: ConsentRecord) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(consentStorageKey, JSON.stringify(record));
  window.dispatchEvent(
    new CustomEvent('blossom-consent-change', { detail: record }),
  );
}

export function hasConsent(record: ConsentRecord, purpose: keyof ConsentRecord['decisions']) {
  return record.decisions[purpose].status === 'granted';
}
