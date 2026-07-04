/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_APP_ENV?: 'development' | 'staging' | 'production';
  readonly VITE_API_ORIGIN?: string;
  readonly VITE_MEDIA_ORIGIN?: string;
  readonly VITE_ENVIRONMENT_LABEL?: string;
  readonly VITE_CRM_API_URL?: string;
  readonly VITE_ANALYTICS_API_URL?: string;
  readonly VITE_LEIA_API_URL?: string;
  readonly VITE_ERROR_REPORTING_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
