import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Sparkles } from 'lucide-react';
import LanguageSwitcher from '../localization/LanguageSwitcher';
import LocalizedLink from '../localization/LocalizedLink';
import { tr } from '../localization/runtime';
import { useLocalization } from '../localization/useLocalization';
import { headerNavigation } from '../routes/navigation';
import { homeAnchors } from '../routes/paths';
import FollowLeia from './leia/FollowLeia';
export default function Header() {
  const { locale } = useLocalization();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);
  const primaryCount = locale === 'en' ? 8 : 5;
  const primaryNav = headerNavigation.slice(0, primaryCount);
  const secondaryNav = headerNavigation.slice(primaryCount);
    return (<header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'glass shadow-soft py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
        <LocalizedLink to={homeAnchors.hero} className="flex min-w-11 min-h-11 items-center gap-2.5 shrink-0">
          <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center shadow-glow">
            <span className="text-white text-base font-bold leading-none">B</span>
          </div>
          <span className="font-serif font-bold text-text-primary text-lg hidden sm:block">
            {tr('brand.blossom')} <span className="text-primary">{tr('brand.baby')}</span>
          </span>
        </LocalizedLink>

        <nav className="hidden xl:flex items-center gap-0.5">
          {primaryNav.map((link) => (<LocalizedLink key={link.label} to={link.to} className="px-3 py-2 text-text-secondary font-medium text-sm rounded-xl hover:text-primary hover:bg-primary/5 transition-all duration-200 whitespace-nowrap">
              {link.label}
            </LocalizedLink>))}
          <div className="relative group">
            <button type="button" aria-haspopup="menu" className="px-3 py-2 text-text-secondary font-medium text-sm rounded-xl hover:text-primary hover:bg-primary/5 transition-all duration-200 flex items-center gap-1">
              {tr('content.more.4bab2d8fe1')} <ChevronDown size={14}/>
            </button>
            <div className="absolute top-full right-0 mt-2 glass rounded-2xl shadow-float p-2 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 pointer-events-none group-hover:pointer-events-auto group-focus-within:pointer-events-auto transition-all duration-200 min-w-[160px]">
              {secondaryNav.map((link) => (<LocalizedLink key={link.label} to={link.to} className="block px-4 py-2 text-text-secondary font-medium text-sm rounded-xl hover:text-primary hover:bg-primary/5 transition-all duration-200">
                  {link.label}
                </LocalizedLink>))}
              <div className="px-2 pt-2 mt-1 border-t border-text-primary/5">
                <FollowLeia variant="menu" />
              </div>
            </div>
          </div>
        </nav>

        <div className="flex items-center gap-3">
          <div className="relative hidden md:block">
            <LanguageSwitcher />
          </div>
          <div className="hidden 2xl:block">
            <FollowLeia variant="compact" />
          </div>

          <LocalizedLink to={homeAnchors.earlyAccess} className="hidden sm:flex items-center gap-2 px-5 py-2.5 bg-[#B62F69] text-white font-semibold rounded-full text-sm shadow-glow hover:bg-text-primary hover:-translate-y-0.5 transition-all duration-300 whitespace-nowrap">
            <Sparkles size={14}/>
            {tr('content.join.early.access.ca500d1f8a')}
          </LocalizedLink>

          <button type="button" onClick={() => setMobileOpen(!mobileOpen)} aria-expanded={mobileOpen} aria-controls="mobile-navigation" aria-label={mobileOpen ? tr('navigation.closeMenu') : tr('navigation.openMenu')} className="xl:hidden min-w-11 min-h-11 p-2 rounded-xl text-text-secondary hover:text-primary hover:bg-primary/5 transition-all duration-200 flex items-center justify-center">
            {mobileOpen ? <X size={22}/> : <Menu size={22}/>}
          </button>
        </div>
      </div>

      {mobileOpen && (<div id="mobile-navigation" className="xl:hidden glass border-t border-white/30 shadow-float">
          <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
            {headerNavigation.map((link) => (<LocalizedLink key={link.label} to={link.to} onClick={() => setMobileOpen(false)} className="px-4 py-3 text-text-secondary font-medium text-sm rounded-xl hover:text-primary hover:bg-primary/5 transition-all duration-200">
                {link.label}
              </LocalizedLink>))}
            <LanguageSwitcher variant="mobile" onSelect={() => setMobileOpen(false)}/>
            <FollowLeia variant="menu" />
            <LocalizedLink to={homeAnchors.earlyAccess} onClick={() => setMobileOpen(false)} className="mt-2 btn-primary justify-center">
              <Sparkles size={14}/>
              {tr('content.join.early.access.ca500d1f8a')}
            </LocalizedLink>
          </div>
        </div>)}
    </header>);
}
