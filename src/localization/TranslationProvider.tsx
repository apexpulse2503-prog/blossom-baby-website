import { useEffect, useMemo } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import { getLanguage, isLocale, type Locale } from './config';
import { detectLocale } from './detection';
import { LocalizationContext } from './LocalizationContext';
import { localizePath, switchLocalePath } from './path';
import { persistLocale } from './persistence';
import { setRuntimeLocale, tr } from './runtime';

type TranslationProviderProps = {
  children: React.ReactNode;
};

export default function TranslationProvider({ children }: TranslationProviderProps) {
  const params = useParams();
  const location = useLocation();
  const locale = isLocale(params.locale) ? params.locale : detectLocale(location.pathname);
  const language = getLanguage(locale);

  setRuntimeLocale(locale);

  useEffect(() => {
    persistLocale(locale);
    document.documentElement.lang = language.htmlLang;
    document.documentElement.dir = language.direction;
  }, [locale, language.direction, language.htmlLang]);

  const value = useMemo(
    () => ({
      locale,
      language,
      setLocale: (nextLocale: Locale) => {
        persistLocale(nextLocale);
        const nextPath = switchLocalePath(
          `${location.pathname}${location.search}${location.hash}`,
          nextLocale,
        );
        window.location.assign(nextPath);
      },
      t: tr,
      localizePath: (path: string) => localizePath(path, locale),
    }),
    [locale, language, location.pathname, location.search, location.hash],
  );

  return <LocalizationContext.Provider value={value}>{children}</LocalizationContext.Provider>;
}
