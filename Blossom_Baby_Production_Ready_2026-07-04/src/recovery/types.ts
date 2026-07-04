export type BackupClass = 'database' | 'media' | 'configuration' | 'search-index';

export type BackupPolicy = {
  class: BackupClass;
  frequency: string;
  retentionDays: number;
  encrypted: boolean;
  crossRegion: boolean;
  immutable: boolean;
  restoreTestFrequency: string;
};

export const backupPolicies: BackupPolicy[] = [
  { class: 'database', frequency: 'continuous-pitr-plus-daily', retentionDays: 35, encrypted: true, crossRegion: true, immutable: true, restoreTestFrequency: 'monthly' },
  { class: 'media', frequency: 'continuous-replication-plus-daily-inventory', retentionDays: 90, encrypted: true, crossRegion: true, immutable: true, restoreTestFrequency: 'quarterly' },
  { class: 'configuration', frequency: 'on-change-plus-daily', retentionDays: 365, encrypted: true, crossRegion: true, immutable: true, restoreTestFrequency: 'monthly' },
  { class: 'search-index', frequency: 'daily-snapshot', retentionDays: 14, encrypted: true, crossRegion: false, immutable: false, restoreTestFrequency: 'quarterly' },
];

export const recoveryObjectives = {
  tierOne: { rpoMinutes: 5, rtoMinutes: 60 },
  tierTwo: { rpoMinutes: 60, rtoMinutes: 240 },
  publicWebsite: { rpoMinutes: 1440, rtoMinutes: 30 },
} as const;
