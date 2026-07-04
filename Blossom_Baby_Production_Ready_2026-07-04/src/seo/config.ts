import { siteConfig } from '../config/site.config';

export const seoConfig = {
  siteName: 'Blossom Baby',
  defaultSiteUrl: siteConfig.domain,
  defaultSocialImage: '/og/home.jpg',
  twitterCard: 'summary_large_image',
} as const;

export function getSiteUrl() {
  const configured = siteConfig.domain;
  if (configured) return configured.replace(/\/$/, '');
  if (typeof window !== 'undefined') return window.location.origin;
  return seoConfig.defaultSiteUrl;
}
