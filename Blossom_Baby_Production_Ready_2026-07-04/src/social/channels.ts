export type SocialChannelId =
  | 'instagram'
  | 'tiktok'
  | 'youtube'
  | 'telegram'
  | 'facebook'
  | 'linkedin'
  | 'x'
  | 'pinterest'
  | 'podcast'
  | 'mobileApp';

export type SocialChannel = {
  id: SocialChannelId;
  label: string;
  url: string | null;
  enabled: boolean;
  profileHandle?: string;
};

export const socialChannels: SocialChannel[] = [
  { id: 'instagram', label: 'Instagram', url: siteConfig.socialLinks.instagram, enabled: productionConfig.featureFlags.socialLinks },
  { id: 'tiktok', label: 'TikTok', url: siteConfig.socialLinks.tiktok, enabled: productionConfig.featureFlags.socialLinks },
  { id: 'youtube', label: 'YouTube', url: siteConfig.socialLinks.youtube, enabled: productionConfig.featureFlags.socialLinks },
  { id: 'telegram', label: 'Telegram', url: siteConfig.socialLinks.telegram, enabled: productionConfig.featureFlags.socialLinks },
  { id: 'facebook', label: 'Facebook', url: siteConfig.socialLinks.facebook, enabled: productionConfig.featureFlags.socialLinks },
  { id: 'linkedin', label: 'LinkedIn', url: siteConfig.socialLinks.linkedin, enabled: productionConfig.featureFlags.socialLinks },
  { id: 'x', label: 'X', url: siteConfig.socialLinks.x, enabled: productionConfig.featureFlags.socialLinks },
  { id: 'pinterest', label: 'Pinterest', url: null, enabled: false },
  { id: 'podcast', label: 'Podcast', url: null, enabled: false },
  { id: 'mobileApp', label: 'Mobile App', url: null, enabled: false },
];

export function isSafeSocialUrl(url: string | null): url is string {
  if (!url) return false;
  try {
    return new URL(url).protocol === 'https:';
  } catch {
    return false;
  }
}

export function getSocialChannelState(channel: SocialChannel) {
  return channel.enabled && isSafeSocialUrl(channel.url) ? 'live' : 'coming-soon';
}

export function getActiveSocialChannels() {
  return socialChannels.filter((channel) => getSocialChannelState(channel) === 'live');
}
import { productionConfig } from '../config/production.config';
import { siteConfig } from '../config/site.config';
