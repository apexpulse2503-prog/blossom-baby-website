import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { createContextualPrompt, resolveLeiaPageContext } from './pageContext';

export default function LeiaContextRuntime() {
  const location = useLocation();

  useEffect(() => {
    const page = resolveLeiaPageContext(location.pathname);
    const prompt = createContextualPrompt(page);
    window.dispatchEvent(
      new CustomEvent('blossom-leia-context', {
        detail: { page, prompt },
      }),
    );
  }, [location.pathname]);

  return null;
}
