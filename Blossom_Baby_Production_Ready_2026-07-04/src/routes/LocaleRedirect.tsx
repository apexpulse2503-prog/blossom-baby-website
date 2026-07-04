import { Navigate, useLocation } from 'react-router-dom';
import { detectLocale } from '../localization/detection';
import { localizePath } from '../localization/path';

export default function LocaleRedirect() {
  const location = useLocation();
  const locale = detectLocale(location.pathname);
  const destination = localizePath(
    `${location.pathname}${location.search}${location.hash}`,
    locale,
  );

  return <Navigate to={destination} replace />;
}
