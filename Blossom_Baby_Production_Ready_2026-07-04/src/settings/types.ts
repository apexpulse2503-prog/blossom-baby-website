export type SettingScope = 'global' | 'environment' | 'country' | 'region' | 'tenant';
export type SettingCategory =
  | 'languages'
  | 'countries'
  | 'social-links'
  | 'contacts'
  | 'legal'
  | 'seo'
  | 'media'
  | 'features';

export type PlatformSetting = {
  key: string;
  category: SettingCategory;
  scope: SettingScope;
  scopeId?: string;
  value: unknown;
  version: number;
  sensitive: boolean;
  updatedBy: string;
  updatedAt: string;
};

export interface SettingsRepository {
  resolve<T>(key: string, context: { environment: string; country?: string; region?: string; tenantId?: string }): Promise<T | null>;
  set(setting: PlatformSetting): Promise<void>;
  history(key: string): Promise<PlatformSetting[]>;
}
