import { tr } from '../localization/runtime';
import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { faqCategories, type FAQ } from '../content/faqData';
import { trackEvent } from '../analytics/queue';
import LocalizedLink from '../localization/LocalizedLink';
function FAQItem({ q, a }: FAQ) {
    const [open, setOpen] = useState(false);
    const toggle = () => {
      const nextOpen = !open;
      setOpen(nextOpen);
      if (nextOpen) trackEvent('faq_view', { question: q });
    };
    return (<div data-motion-card className={`relative border rounded-2xl transition-all duration-300 overflow-hidden
                    ${open ? 'border-primary/30 shadow-soft bg-primary/2' : 'border-text-primary/8 hover:border-primary/20'}`}>
      <button type="button" onClick={toggle} aria-expanded={open} className="w-full flex items-start justify-between gap-4 p-5 text-left">
        <span className="font-semibold text-text-primary text-sm leading-snug">{q}</span>
        <ChevronDown size={18} className={`text-text-muted shrink-0 mt-0.5 transition-transform duration-300 ${open ? 'rotate-180 text-primary' : ''}`}/>
      </button>
      {open && (<div className="px-5 pb-5">
          <p className="text-text-secondary text-sm leading-relaxed">{a}</p>
        </div>)}
    </div>);
}
export default function FAQSection() {
    const [activeCategory, setActiveCategory] = useState(faqCategories[0].label);
    const active = faqCategories.find((c) => c.label === activeCategory)!;
    return (<section id="faq" className="section-padding bg-bg relative overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="section-tag mx-auto mb-6">
            <HelpCircle size={12}/>
            <span>{tr("content.faq.label")}</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-text-primary leading-tight mb-4">{tr("content.common.7de90a6524")}{' '}
            <span className="gradient-text italic">{tr("content.questions.9a1fc1731f")}</span>
          </h2>
          <p className="text-text-secondary text-xl font-light">{tr("content.everything.you.need.to.know.about.blossom..92321664c9")}</p>
        </div>

        <div className="grid sm:grid-cols-3 gap-4 mb-10" data-motion-reveal>
          {[
            [tr("content.for.families.06e921684a"), tr("content.blossom.baby.is.a.premium.family.ecosystem.4677e8d10a")],
            [tr("content.leia.e71b60237e"), tr("content.leia.is.your.ai.family.companion.trained.o.67cd8ea62a")],
            [tr("content.healthcare.bb6cad8763"), tr("phase11.healthcare.boundary")],
          ].map(([title, description]) => (<div key={title} className="card-base p-4"><h3 className="font-semibold text-text-primary text-sm mb-2">{title}</h3><p className="text-text-secondary text-xs leading-relaxed">{description}</p></div>))}
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {faqCategories.map(({ label }) => (<button type="button" key={label} onClick={() => setActiveCategory(label)} aria-pressed={activeCategory === label} className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200
                          ${activeCategory === label
                ? 'bg-primary text-white shadow-glow'
                : 'bg-white text-text-secondary border border-text-primary/10 hover:border-primary/30'}`}>
              {label}
            </button>))}
        </div>

        {/* FAQ items */}
        <div className="space-y-3">
          {active.faqs.map(({ q, a }) => (<FAQItem key={q} q={q} a={a}/>))}
        </div>

        <div className="mt-10 text-center">
          <p className="text-text-muted text-sm max-w-2xl mx-auto mb-4">{tr("phase11.trust.description")}</p>
          <p className="text-text-secondary mb-4">{tr("content.can.t.find.your.answer.8723875ac9")}</p>
          <LocalizedLink to="/contact" className="btn-primary inline-flex items-center gap-2">{tr("content.contact.our.team.a3a1395254")}</LocalizedLink>
          <a href="#early-access" className="btn-secondary inline-flex ml-3">{tr("phase11.cta.requestEarlyAccess")}</a>
        </div>
      </div>
    </section>);
}
