import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLocalization } from './useLocalization';

export default function LocalizedAnchors() {
  const location = useLocation();
  const { localizePath } = useLocalization();

  useEffect(() => {
    const localizeAnchors = () => {
      document.querySelectorAll<HTMLAnchorElement>('a[href^="/"]').forEach((anchor) => {
        const href = anchor.getAttribute('href');
        if (href) anchor.setAttribute('href', localizePath(href));
      });
    };

    localizeAnchors();
    const observer = new MutationObserver(localizeAnchors);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [location.pathname, location.search, location.hash, localizePath]);

  return null;
}
