const value = (input: string | undefined) => input?.trim() || '';
const optional = (input: string | undefined) => value(input) || null;

export const siteConfig = Object.freeze({
  domain: value(import.meta.env.VITE_SITE_URL),
  launchDate: optional(import.meta.env.VITE_LAUNCH_DATE),
  contactEmail: optional(import.meta.env.VITE_CONTACT_EMAIL),
  socialLinks: Object.freeze({
    instagram: optional(import.meta.env.VITE_SOCIAL_INSTAGRAM_URL),
    tiktok: optional(import.meta.env.VITE_SOCIAL_TIKTOK_URL),
    youtube: optional(import.meta.env.VITE_SOCIAL_YOUTUBE_URL),
    telegram: optional(import.meta.env.VITE_SOCIAL_TELEGRAM_URL),
    facebook: optional(import.meta.env.VITE_SOCIAL_FACEBOOK_URL),
    linkedin: optional(import.meta.env.VITE_SOCIAL_LINKEDIN_URL),
    x: optional(import.meta.env.VITE_SOCIAL_X_URL),
  }),
});

export type SiteConfig = typeof siteConfig;
