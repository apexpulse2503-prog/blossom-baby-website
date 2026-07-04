import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { defaultLocale, getLanguage } from './localization/config';
import { detectLocale } from './localization/detection';
import { loadTranslationResource } from './localization/resources';
import { initializeRuntimeLocale } from './localization/runtime';
import './index.css';
import { preparePWA } from './pwa/runtime';

async function bootstrap() {
  const locale = detectLocale();
  const language = getLanguage(locale);
  document.documentElement.lang = language.htmlLang;
  document.documentElement.dir = language.direction;
  const activeResource = await loadTranslationResource(locale);
  const fallbackResource =
    locale === defaultLocale ? activeResource : await loadTranslationResource(defaultLocale);

  initializeRuntimeLocale(locale, activeResource, fallbackResource);
  const { default: App } = await import('./App.tsx');

  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </StrictMode>,
  );
  preparePWA();
}

void bootstrap();
