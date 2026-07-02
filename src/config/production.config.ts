export type AnalyticsMode = 'disabled' | 'development' | 'production';

const value = (input: string | undefined) => input?.trim() || '';
const enabled = (input: string | undefined) => input?.trim().toLowerCase() === 'true';
const analyticsMode = (input: string | undefined): AnalyticsMode => {
  if (input === 'development' || input === 'production') return input;
  return 'disabled';
};

export const productionConfig = Object.freeze({
  environment: value(import.meta.env.VITE_APP_ENV) || 'development',
  api: Object.freeze({
    origin: value(import.meta.env.VITE_API_ORIGIN),
    crm: value(import.meta.env.VITE_CRM_API_URL),
    analytics: value(import.meta.env.VITE_ANALYTICS_API_URL),
    leia: value(import.meta.env.VITE_LEIA_API_URL),
    media: value(import.meta.env.VITE_MEDIA_ORIGIN),
    errorReporting: value(import.meta.env.VITE_ERROR_REPORTING_URL),
  }),
  analytics: Object.freeze({
    mode: analyticsMode(import.meta.env.VITE_ANALYTICS_MODE),
    id: value(import.meta.env.VITE_ANALYTICS_ID),
    providers: Object.freeze({
      ga4: value(import.meta.env.VITE_GA_ID),
      gtm: value(import.meta.env.VITE_GTM_ID),
      metaPixel: value(import.meta.env.VITE_META_PIXEL_ID),
      linkedInPixel: value(import.meta.env.VITE_LINKEDIN_PIXEL_ID),
      xPixel: value(import.meta.env.VITE_X_PIXEL_ID),
    }),
  }),
  featureFlags: Object.freeze({
    heroVideo: enabled(import.meta.env.VITE_FEATURE_HERO_VIDEO),
    leiaMedia: enabled(import.meta.env.VITE_FEATURE_LEIA_MEDIA),
    socialLinks: enabled(import.meta.env.VITE_FEATURE_SOCIAL_LINKS),
    productionForms: enabled(import.meta.env.VITE_FEATURE_PRODUCTION_FORMS),
  }),
});

export type ProductionConfig = typeof productionConfig;
