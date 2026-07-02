import {
  Baby,
  Brain,
  Heart,
  HeartPulse,
  Network,
  Sparkles,
  Sprout,
  Users,
  ArrowRight,
} from 'lucide-react';
import { tr } from '../localization/runtime';

const stages = [
  { label: tr('phase20.family.planning'), icon: Sprout, color: 'text-primary bg-primary/10', need: tr('phase11.early.futureParents.description'), solution: tr('content.one.ecosystem.supporting.67582d7315'), leia: tr('phase20.family.leiaGuide'), outcome: tr('phase11.early.benefit.shape') },
  { label: tr('phase20.family.pregnant'), icon: HeartPulse, color: 'text-accent-dark bg-accent/20', need: tr('content.week.by.week.tracking.symptom.management.b.410a6f3f87'), solution: tr('phase3.preview.observation'), leia: tr('phase3.preview.leiaAnswer'), outcome: tr('phase3.preview.appointment') },
  { label: tr('content.birth.planning.d1781c09b5'), icon: Heart, color: 'text-leia bg-leia/10', need: tr('phase11.healthcare.description'), solution: tr('content.a.structured.space.for.questions.encourage.143448f788'), leia: tr('phase3.preview.boundary'), outcome: tr('phase3.principles.clarity') },
  { label: tr('phase20.family.newborn'), icon: Baby, color: 'text-gold-dark bg-gold/15', need: tr('phase11.early.newParents.description'), solution: tr('content.development.milestones.feeding.logs.sleep..f48d50550b'), leia: tr('phase20.family.leiaGuide'), outcome: tr('phase3.preview.dailySummary') },
  { label: tr('content.baby.development.57b4efeaa0'), icon: Network, color: 'text-primary bg-primary/10', need: tr('content.family.growth.411e40f192'), solution: tr('content.beautiful.charts.showing.your.baby.s.progr.56023a7c78'), leia: tr('phase3.preview.source'), outcome: tr('content.wellness.score.4edf927bfa') },
  { label: tr('phase20.family.growing'), icon: Users, color: 'text-leia bg-leia/10', need: tr('phase11.early.families.description'), solution: tr('phase11.community.description'), leia: tr('phase11.leia.story.description'), outcome: tr('phase3.metrics.ecosystem') },
];

export function JourneySeparator() {
  return <div className="journey-separator" aria-hidden="true" />;
}

export default function FamilyJourney() {
  return (
    <section className="relative py-14 sm:py-20 px-4 bg-gradient-to-b from-white to-bg overflow-hidden" aria-label={tr('content.your.family.s.f94cf69c8e')}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12"><span className="section-tag mx-auto mb-4">{tr('content.your.family.s.f94cf69c8e')}</span><h2 className="font-serif text-3xl sm:text-5xl font-bold text-text-primary mb-4">{tr('phaseX.cta.startFamilyJourney')}</h2><p className="text-text-secondary text-lg">{tr('content.one.ecosystem.supporting.67582d7315')}</p></div>
        <div className="journey-rail grid md:grid-cols-2 xl:grid-cols-3 gap-5">
          {stages.map(({ label, icon: Icon, color, need, solution, leia, outcome }, index) => (
            <article key={label} className="card-base p-6 flex flex-col relative" data-motion-reveal>
              <div className="flex items-center gap-3 mb-5"><div className={`journey-node relative z-10 w-12 h-12 rounded-2xl ${color} flex items-center justify-center shrink-0`}>
                <Icon size={20} />
              </div><div><span className="text-[10px] font-bold text-primary/50">{String(index + 1).padStart(2, '0')}</span><h3 className="font-serif text-xl font-bold text-text-primary">{label}</h3></div></div>
              <div className="space-y-3 mb-6"><p className="text-text-secondary text-sm leading-relaxed">{need}</p><p className="text-text-primary text-sm font-medium">{solution}</p><div className="rounded-2xl bg-leia/8 border border-leia/10 p-3"><span className="text-leia text-xs font-bold">Leia</span><p className="text-text-secondary text-xs mt-1">{leia}</p></div><p className="text-primary text-xs font-semibold">{outcome}</p></div>
              <a href="#early-access" className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">{tr('phaseX.cta.startFamilyJourney')}<ArrowRight size={14}/></a>
            </article>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-3"><a href="#leia" className="btn-secondary inline-flex items-center gap-2"><Brain size={16}/>{tr('phase11.cta.meetLeia')}</a><a href="#early-access" className="btn-primary inline-flex items-center gap-2"><Sparkles size={16}/>{tr('phase11.cta.requestEarlyAccess')}</a></div>
      </div>
    </section>
  );
}
