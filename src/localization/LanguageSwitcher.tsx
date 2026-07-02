import { ChevronDown, Globe } from 'lucide-react';
import { useState } from 'react';
import { languages } from './config';
import { useLocalization } from './useLocalization';
import { analyticsService } from '../analytics/service';

type LanguageSwitcherProps = {
  variant?: 'header' | 'footer' | 'mobile';
  onSelect?: () => void;
};

export default function LanguageSwitcher({ variant = 'header', onSelect }: LanguageSwitcherProps) {
  const [open, setOpen] = useState(false);
  const { locale, language, setLocale } = useLocalization();

  if (variant === 'mobile') {
    return (
      <div className="pt-3 border-t border-primary/10 flex items-center gap-2 flex-wrap">
        {languages.map(({ code, label }) => (
          <button
            type="button"
            key={code}
            onClick={() => {
              analyticsService.track('language_change', { from: locale, to: code });
              setLocale(code);
              onSelect?.();
            }}
            className={`min-h-11 px-3 py-2 text-xs font-semibold rounded-full transition-all duration-200 ${
              locale === code ? 'bg-primary text-white' : 'bg-primary/10 text-primary hover:bg-primary/20'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    );
  }

  const footer = variant === 'footer';

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className={
          footer
            ? 'min-h-11 flex items-center gap-1.5 px-2 text-white/70 text-sm hover:text-white transition-colors'
            : 'flex items-center gap-1.5 px-3 py-2 text-text-secondary font-medium text-sm rounded-xl hover:text-primary hover:bg-primary/5 transition-all duration-200'
        }
      >
        <Globe size={footer ? 14 : 15} />
        <span>{language.label}</span>
        <ChevronDown size={12} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div
          className={
            footer
              ? 'absolute bottom-full mb-2 right-0 bg-text-primary border border-white/10 rounded-xl p-2 shadow-float'
              : 'absolute top-full right-0 mt-2 glass rounded-2xl shadow-float p-2 min-w-[130px]'
          }
        >
          {languages.map(({ code, label, nativeName }) => (
            <button
              type="button"
              key={code}
              onClick={() => {
                analyticsService.track('language_change', { from: locale, to: code });
                setLocale(code);
                setOpen(false);
                onSelect?.();
              }}
              className={`block w-full text-left px-3 py-1.5 text-sm rounded-lg transition-colors ${
                locale === code
                  ? footer
                    ? 'text-primary bg-primary/10'
                    : 'bg-primary/10 text-primary'
                  : footer
                    ? 'text-white/70 hover:text-white hover:bg-white/5'
                    : 'text-text-secondary hover:text-primary hover:bg-primary/5'
              }`}
            >
              <span className="font-semibold">{label}</span>
              <span className="ml-2 opacity-70">{nativeName}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
