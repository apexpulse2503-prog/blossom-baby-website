import { analyticsService } from '../analytics/service';
import { getSocialChannelState, isSafeSocialUrl, socialChannels, type SocialChannelId } from './channels';

export function getSocialDestination(id: SocialChannelId) {
  const channel = socialChannels.find((item) => item.id === id);
  return channel && getSocialChannelState(channel) === 'live' ? channel.url : null;
}

export function openSocialChannel(id: SocialChannelId, source: string) {
  const url = getSocialDestination(id);
  if (!isSafeSocialUrl(url)) return false;
  analyticsService.track('social_click', { channel: id, source });
  window.open(url, '_blank', 'noopener,noreferrer');
  return true;
}

export function createShareUrl(network: 'facebook' | 'linkedin' | 'x' | 'telegram', url: string, text: string) {
  const target = encodeURIComponent(url);
  const message = encodeURIComponent(text);
  const links = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${target}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${target}`,
    x: `https://x.com/intent/post?url=${target}&text=${message}`,
    telegram: `https://t.me/share/url?url=${target}&text=${message}`,
  };
  return links[network];
}
