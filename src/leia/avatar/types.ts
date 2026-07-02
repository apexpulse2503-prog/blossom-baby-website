export const avatarModes = [
  'static',
  'animated',
  'talking',
  'video',
  '3d',
  'digital-human',
] as const;

export type LeiaAvatarMode = (typeof avatarModes)[number];

export type AvatarConfiguration = {
  mode: LeiaAvatarMode;
  assetId: string;
  locale: string;
  voiceId?: string;
  animationProfile?: string;
  lipSyncEnabled: boolean;
  reducedMotionFallback: LeiaAvatarMode;
  enabled: boolean;
};

export interface AvatarRenderer {
  supports(mode: LeiaAvatarMode): boolean;
  preload(configuration: AvatarConfiguration): Promise<void>;
  renderSpeech(text: string, configuration: AvatarConfiguration): Promise<void>;
  stop(): void;
}
