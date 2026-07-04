import { Heart } from 'lucide-react';
import LanguageSwitcher from '../localization/LanguageSwitcher';
import LocalizedLink from '../localization/LocalizedLink';
import { tr } from '../localization/runtime';
import { footerNavigation } from '../routes/navigation';
import { paths } from '../routes/paths';
import FollowLeia from './leia/FollowLeia';
import NewsletterSignup from './leia/NewsletterSignup';
import { analyticsService } from '../analytics/service';

export default function Footer() {
  return (
    <footer className="bg-text-primary text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 orb bg-primary/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 relative">
        <div className="grid lg:grid-cols-[2fr_1fr] gap-12 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-2xl bg-primary flex items-center justify-center shadow-glow">
                <span className="text-white font-bold text-lg leading-none">B</span>
              </div>
              <span className="font-serif font-bold text-xl text-white">
                {tr('brand.blossom')} <span className="text-primary">{tr('brand.baby')}</span>
              </span>
            </div>
            <p className="text-white/50 leading-relaxed max-w-md mb-6">
              {tr('content.the.future.operating.system.for.modern.fam.2d1b14dcb6')}
            </p>
            <FollowLeia variant="dark" className="max-w-md" />
            <LocalizedLink
              to={paths.contact}
              className="inline-block text-white/50 text-sm hover:text-white mt-5"
            >
              {tr('media.footer.contact')}
            </LocalizedLink>
          </div>

          <div>
            <h2 className="font-semibold text-white mb-2">{tr('newsletter.heading')}</h2>
            <p className="text-white/50 text-sm mb-4">{tr('newsletter.description')}</p>
            <NewsletterSignup variant="dark" compact />
          </div>
        </div>

        <div className="mb-12 p-5 rounded-3xl border border-white/10 bg-white/5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <p className="text-white font-semibold text-sm">{tr('phase11.trust.title')}</p>
            <p className="text-white/50 text-xs mt-1 max-w-2xl">{tr('phase11.trust.description')}</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <LocalizedLink to={paths.privacy} className="text-white/70 text-sm hover:text-white">{tr('content.privacy.cf01481f62')}</LocalizedLink>
            <LocalizedLink to={paths.healthcareDisclaimer} className="text-white/70 text-sm hover:text-white">{tr('legal.healthcare-disclaimer.title')}</LocalizedLink>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-4 mb-12">
          {[
            [tr('newsletter.pregnancy'), tr('phase11.early.futureParents.description')],
            [tr('newsletter.baby'), tr('phase11.early.newParents.description')],
            [tr('newsletter.investor'), tr('phase11.investors.next.description')],
          ].map(([title, description]) => (<div key={title} className="rounded-2xl border border-white/10 bg-white/5 p-4"><p className="text-white font-semibold text-sm">{title}</p><p className="text-white/50 text-xs leading-relaxed mt-2">{description}</p></div>))}
        </div>

        <aside data-placement="footer-partners" className="mb-12 rounded-3xl border border-gold/20 bg-white/5 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div><span className="text-gold text-[10px] font-bold uppercase tracking-widest">{tr('phase3.status.planned')}</span><p className="text-white font-semibold mt-1">{tr('phase11.advertisers.inventory.newsletter.title')}</p><p className="text-white/50 text-xs mt-1 max-w-2xl">{tr('phase11.advertisers.inventory.newsletter.description')}</p></div>
          <LocalizedLink to="/contact?topic=partners" className="btn-secondary shrink-0">{tr('phase11.cta.partnershipInquiry')}</LocalizedLink>
        </aside>

        <div className="mb-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: tr('phase19.early.familyTab'), action: tr('phase19.early.familyCta'), to: '/#early-access', intent: 'family-early-access' },
            { label: tr('phase11.final.advertiser'), action: tr('phase11.cta.requestMediaKit'), to: '/advertisers', intent: 'advertiser-media-kit' },
            { label: tr('phase11.final.healthcare'), action: tr('phase11.cta.contactHealthcareTeam'), to: '/contact?topic=healthcare', intent: 'healthcare-partnership' },
            { label: tr('phase11.final.investor'), action: tr('phase11.cta.requestInvestorMaterials'), to: '/contact?topic=investors', intent: 'investor-inquiry' },
          ].map(({ label, action, to, intent }) => (<LocalizedLink key={intent} to={to} onClick={() => analyticsService.track(intent === 'investor-inquiry' ? 'investor_contact_requested' : intent === 'advertiser-media-kit' ? 'media_kit_requested' : 'cta_click', { source: 'footer-commercial', intent })} data-lead-intent={intent} data-source="footer-commercial" className="rounded-2xl border border-white/10 bg-white/5 p-4 hover:bg-white/10 transition-colors"><span className="block text-white/50 text-xs">{label}</span><strong className="block text-white text-sm mt-1">{action}</strong></LocalizedLink>))}
        </div>

        <div className="mb-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm">
          <LocalizedLink to="/advertisers" className="text-white/70 hover:text-white">{tr('phase11.cta.requestMediaKit')}</LocalizedLink>
          <LocalizedLink to={paths.contact} className="text-white/70 hover:text-white">{tr('media.footer.contact')}</LocalizedLink>
          <LocalizedLink to={paths.privacy} className="text-white/70 hover:text-white">{tr('content.privacy.cf01481f62')}</LocalizedLink>
          <LocalizedLink to={paths.terms} className="text-white/70 hover:text-white">{tr('content.terms.a55a275aa6')}</LocalizedLink>
          <LocalizedLink to={paths.healthcareDisclaimer} className="text-white/70 hover:text-white">{tr('legal.healthcare-disclaimer.title')}</LocalizedLink>
          <LocalizedLink to={paths.advertisingPolicy} className="text-white/70 hover:text-white">{tr('legal.advertising-policy.title')}</LocalizedLink>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 mb-12">
          {footerNavigation.map(({ section, links }) => (
            <div key={section}>
              <h2 className="font-semibold text-white text-sm mb-4">{section}</h2>
              <ul className="space-y-2.5">
                {links.map(({ label, to }) => (
                  <li key={label}>
                    <LocalizedLink to={to} className="text-white/70 text-sm hover:text-white transition-colors duration-200">
                      {label}
                    </LocalizedLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 text-white/70 text-sm">
            <span>{tr('content.2025.blossom.baby.made.with.6ffda7530d')}</span>
            <Heart size={13} className="text-primary" fill="currentColor" />
            <span>{tr('content.for.families.worldwide.e01b02e118')}</span>
          </div>

          <div className="flex items-center gap-4">
            <LanguageSwitcher variant="footer" />
            <span className="text-white/20 text-xs">|</span>
            <LocalizedLink to={paths.privacy} className="text-white/70 text-sm hover:text-white transition-colors">
              {tr('content.privacy.cf01481f62')}
            </LocalizedLink>
            <LocalizedLink to={paths.terms} className="text-white/70 text-sm hover:text-white transition-colors">
              {tr('content.terms.a55a275aa6')}
            </LocalizedLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
