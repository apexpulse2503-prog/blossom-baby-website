import { useEffect, useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { appScreenRegistry, type AppScreenRegistryKey } from '../media/appScreens';

type Props = { journey: AppScreenRegistryKey; title: string; fallbackLabel: string; closeLabel: string };

export default function AppScreenshotGallery({ journey, title, fallbackLabel, closeLabel }: Props) {
  const screens = appScreenRegistry[journey];
  const available = [screens.mobile, screens.tablet, screens.desktop].filter((value): value is string => Boolean(value));
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    if (!active) return;
    const close = (event: KeyboardEvent) => event.key === 'Escape' && setActive(null);
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [active]);

  if (available.length === 0) return <div className="card-base min-h-56 grid place-items-center p-8 text-center"><div><div className="mx-auto mb-4 h-16 w-16 rounded-3xl bg-gradient-to-br from-primary/15 to-leia/15"/><h3 className="font-semibold text-text-primary">{title}</h3><p className="mt-2 text-sm text-text-secondary">{fallbackLabel}</p></div></div>;

  return <div aria-label={title} className="grid grid-cols-1 sm:grid-cols-3 gap-4">{available.map((src) => <button key={src} type="button" onClick={() => setActive(src)} className="card-base group relative overflow-hidden"><img src={src} alt={title} loading="lazy" decoding="async" className="w-full h-full object-cover"/><Maximize2 className="absolute right-3 top-3 text-white drop-shadow"/></button>)}{active && <div role="dialog" aria-modal="true" aria-label={title} className="fixed inset-0 z-[100] grid place-items-center bg-text-primary/90 p-4" onClick={() => setActive(null)}><button type="button" aria-label={closeLabel} className="absolute right-5 top-5 text-white" onClick={() => setActive(null)}><X/></button><img src={active} alt={title} className="max-h-[90vh] max-w-[95vw] rounded-3xl object-contain" onClick={(event) => event.stopPropagation()}/></div>}</div>;
}
