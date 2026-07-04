import { tr } from '../localization/runtime';
import ResponsiveImage from './ResponsiveImage';
import { useEffect, useRef } from 'react';
import { Sparkles, Play, Heart, Baby, Users, Stethoscope, Brain } from 'lucide-react';
import FollowLeia from './leia/FollowLeia';
import { mediaRegistry } from '../content/mediaRegistry';
const metrics = [
    { value: '26', label: tr("phase3.metrics.languages"), color: 'text-primary' },
    { value: '8', label: tr("phase3.metrics.coreJourneys"), color: 'text-accent-dark' },
    { value: '1', label: tr("phase3.metrics.ecosystem"), color: 'text-gold-dark' },
    { value: '3', label: tr("phase3.metrics.referenceLocales"), color: 'text-leia' }
];
const floatingIcons = [
    { icon: Heart, color: 'bg-primary/10 text-primary', label: tr("content.mom.care.c6ac624948"), delay: '0s', top: '20%', left: '5%' },
    { icon: Baby, color: 'bg-accent/20 text-accent-dark', label: tr("content.baby.dev.d28fda1bd3"), delay: '1.5s', top: '60%', left: '3%' },
    { icon: Brain, color: 'bg-leia/10 text-leia', label: tr("content.leia.ai.cd14d3ac9e"), delay: '3s', top: '35%', right: '4%' },
    { icon: Stethoscope, color: 'bg-gold/15 text-gold-dark', label: tr("content.healthcare.bb6cad8763"), delay: '2s', top: '70%', right: '5%' },
    { icon: Users, color: 'bg-primary/10 text-primary', label: tr("content.community.bfd58ee3a2"), delay: '4s', top: '15%', right: '8%' }
];
export default function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const container = containerRef.current;
        if (!container)
            return;
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const petals: HTMLDivElement[] = [];
        const petalTimer = window.setTimeout(() => {
            const count = window.matchMedia('(max-width: 767px)').matches ? 8 : 14;
            for (let i = 0; i < count; i++) {
                const petal = document.createElement('div');
                petal.className = 'blossom-petal';
                petal.style.setProperty('--duration', `${12 + (i % 6) * 1.7}s`);
                petal.style.setProperty('--delay', `${(i % 7) * 1.1}s`);
                petal.style.setProperty('--drift', `${((i * 37) % 120) - 60}px`);
                petal.style.left = `${(i * 29) % 100}%`;
                petal.style.top = '0';
                const size = 6 + (i % 5) * 1.5;
                petal.style.width = `${size}px`;
                petal.style.height = `${size}px`;
                container.appendChild(petal);
                petals.push(petal);
            }
        }, reducedMotion ? 0 : 500);
        if (reducedMotion) return () => {
            window.clearTimeout(petalTimer);
            petals.forEach((p) => p.remove());
        };

        let frame = 0;
        const applyMotion = (x = 0, y = 0) => {
            cancelAnimationFrame(frame);
            window.clearTimeout(petalTimer);
            frame = requestAnimationFrame(() => {
                container.style.setProperty('--hero-x', `${x}px`);
                container.style.setProperty('--hero-y', `${y}px`);
                container.style.setProperty('--hero-content-x', `${x * -0.18}px`);
                container.style.setProperty('--hero-content-y', `${y * -0.12}px`);
            });
        };
        const onPointerMove = (event: PointerEvent) => {
            if (event.pointerType === 'touch') return;
            applyMotion((event.clientX / window.innerWidth - 0.5) * 12, (event.clientY / window.innerHeight - 0.5) * 8);
        };
        const onScroll = () => {
            const progress = Math.max(-1, Math.min(1, -container.getBoundingClientRect().top / window.innerHeight));
            applyMotion(0, progress * 12);
        };
        window.addEventListener('pointermove', onPointerMove, { passive: true });
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('pointermove', onPointerMove);
            window.removeEventListener('scroll', onScroll);
            petals.forEach((p) => p.remove());
        };
    }, []);
    return (<section id="hero" ref={containerRef} className="relative min-h-[100svh] lg:min-h-[108svh] overflow-hidden flex flex-col">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 hero-scene">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-white to-accent/10" aria-hidden="true"/>
        <ResponsiveImage src={mediaRegistry.hero.image!} alt={tr("content.families.in.a.blooming.cherry.blossom.gard.e2655721f4")} width="1672" height="941" loading="eager" fetchPriority="high" decoding="sync" className="relative w-full h-full object-cover object-[78%_70%] sm:object-center"/>
        {/* Gradient overlays for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/85 via-white/45 to-white/10 sm:from-white/90 sm:via-white/50 sm:to-transparent"/>
        <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-transparent to-transparent"/>
        <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-transparent to-transparent"/>
      </div>
      <div className="absolute inset-0 hero-sky pointer-events-none z-[1]" aria-hidden="true"/>
      <div className="absolute inset-x-0 bottom-0 h-[48%] hero-tree-breath pointer-events-none z-[2]" aria-hidden="true"/>
      <div className="hero-cloud z-[2] top-[12%] left-[8%]" style={{ '--cloud-speed': '26s' } as React.CSSProperties} aria-hidden="true"/>
      <div className="hero-cloud z-[2] top-[28%] right-[4%] scale-75" style={{ '--cloud-speed': '32s' } as React.CSSProperties} aria-hidden="true"/>
      {[14, 27, 43, 61, 76, 88].map((left, index) => (<span key={left} className={`hero-particle z-[3] ${index > 2 ? 'hidden sm:block' : ''}`} style={{ left: `${left}%`, top: `${20 + (index % 3) * 18}%`, '--particle-speed': `${7 + index}s`, '--particle-delay': `${.35 + index * .16}s`, '--particle-drift-delay': `${index * -.9}s` } as React.CSSProperties} aria-hidden="true"/>))}

      {/* Floating ambient orbs */}
      <div className="absolute top-20 left-10 w-80 h-80 orb bg-primary/10 animate-float pointer-events-none z-0"/>
      <div className="absolute bottom-40 right-10 w-60 h-60 orb bg-accent/15 animate-float-slow pointer-events-none z-0"/>

      {/* Floating ecosystem icons */}
      {floatingIcons.map(({ icon: Icon, color, label, delay, top, left, right }) => (<div key={label} className="ecosystem-float-card absolute z-10 hidden lg:flex flex-col items-center gap-1.5" style={{
                top,
                ...(left !== undefined ? { left } : {}),
                ...(right !== undefined ? { right } : {}),
                animation: `float 6s ease-in-out ${delay} infinite`,
            }}>
          <div className={`w-12 h-12 rounded-2xl ${color} glass flex items-center justify-center shadow-card`}>
            <Icon size={22}/>
          </div>
          <span className="text-xs font-semibold text-text-secondary bg-white/80 backdrop-blur-sm px-2 py-0.5 rounded-full">
            {label}
          </span>
        </div>))}

      {/* Main content */}
      <div className="relative z-10 flex-1 flex items-center pt-28 pb-0 hero-content-parallax">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full">
          <div className="max-w-2xl">
            {/* Tag */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 backdrop-blur-sm 
                            text-primary font-semibold rounded-full text-xs uppercase tracking-widest 
                            border border-primary/20 mb-6 animate-fade-up">
              <Sparkles size={12}/>
              <span>{tr("phase11.hero.eyebrow")}</span>
            </div>

            {/* Headline */}
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-text-primary leading-tight mb-6" style={{ animationDelay: '0.1s' }}>{tr("phase11.hero.title")}</h1>

            {/* Subheadline */}
            <p className="text-text-secondary text-lg sm:text-xl leading-relaxed mb-4 max-w-xl font-light">{tr("phase11.hero.description")}</p>
            <p className="text-text-primary text-sm sm:text-base font-semibold mb-8 max-w-xl">{tr("phase11.hero.statement")}</p>
            <p className="text-text-secondary text-sm leading-relaxed mb-8 max-w-xl">{tr("phase19.copy.hero")}</p>

            {/* CTAs */}
            <div className="hero-actions flex flex-wrap items-center gap-4 mb-12">
              <a href="#early-access" data-analytics-event="hero_cta_click" className="btn-primary hero-cta-primary text-base px-8 py-4">
                <Sparkles size={16}/>{tr("phase11.cta.requestEarlyAccess")}</a>
              <a href="#leia" data-analytics-event="hero_cta_click" className="btn-secondary text-base px-8 py-4 group">
                <span className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center 
                                 group-hover:bg-primary/20 transition-colors">
                  <Play size={12} className="text-primary ml-0.5" fill="currentColor"/>
                </span>{tr("phase11.cta.meetLeia")}</a>
              <a href="#ecosystem" data-analytics-event="hero_cta_click" className="inline-flex min-h-12 items-center gap-2 px-6 py-3 text-text-primary font-semibold text-sm hover:text-primary transition-colors">
                {tr("phase11.cta.exploreEcosystem")}<span aria-hidden="true">→</span>
              </a>
              <a href="#story" data-analytics-event="hero_cta_click" className="inline-flex min-h-12 items-center px-4 py-3 text-leia font-semibold text-sm hover:text-primary transition-colors">{tr("phaseX.cta.startFamilyJourney")}</a>
            </div>
            <FollowLeia variant="compact" className="hero-follow mb-8" />

            {/* Trust indicators */}
            <div className="hero-circle flex items-center gap-3">
              <div className="flex -space-x-2">
                {['L', '26', 'EN', 'AI'].map((label) => (<span key={label} aria-hidden="true" className="w-8 h-8 rounded-full border-2 border-white bg-gradient-to-br from-primary/20 to-leia/20 text-primary text-[9px] font-bold flex items-center justify-center">{label}</span>))}
              </div>
              <span className="text-text-secondary text-sm font-medium">{tr("phase11.hero.circle")}</span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2" aria-label={tr("content.trust.security.3426f9e6da")}>
              {[tr("phase3.principles.consent"), tr("phase3.principles.safety"), tr("phase3.principles.clarity")].map((label) => (<span key={label} className="px-3 py-1.5 rounded-full bg-white/70 border border-primary/10 text-text-secondary text-xs font-semibold">{label}</span>))}
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3" data-motion-reveal>
              {[
                [tr("content.pregnancy.e7511e02e6"), tr("content.trimester.tracking.fe48b204b2")],
                [tr("content.baby.13c3d98d3a"), tr("content.milestone.tracking.0ffe2125c7")],
                [tr("content.mom.0967082f2a"), tr("content.self.care.routines.b9f1c4e3ff")],
                [tr("content.family.4efb6cb7c0"), tr("content.shared.timeline.0ae5c2a4cb")],
              ].map(([title, description]) => (<div key={title} className="rounded-2xl bg-white/70 border border-white/80 px-4 py-3"><p className="text-text-primary text-xs font-semibold">{title}</p><p className="text-text-muted text-[11px] mt-1">{description}</p></div>))}
            </div>
          </div>
        </div>
      </div>

      <aside data-placement="hero-sponsor" className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 mb-4" aria-label={tr("phase11.advertisers.inventory.launch.title")}>
        <div className="glass rounded-2xl border border-gold/20 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div><span className="text-gold-dark text-[10px] font-bold uppercase tracking-widest">{tr("phase3.status.planned")}</span><h2 className="text-text-primary font-semibold text-sm mt-1">{tr("phase11.advertisers.inventory.launch.title")}</h2><p className="text-text-secondary text-xs mt-1 max-w-3xl">{tr("phase11.advertisers.inventory.launch.description")}</p></div>
          <a href="#advertisers" className="btn-secondary shrink-0">{tr("phase11.cta.requestMediaKit")}</a>
        </div>
      </aside>

      {/* Metrics bar */}
      <div className="relative z-10 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="hero-metrics glass rounded-t-3xl border-t border-x border-white/60 shadow-float 
                          grid grid-cols-2 sm:grid-cols-4 divide-x divide-primary/10">
            {metrics.map(({ value, label, color }, index) => (<div key={label} className="hero-stat flex flex-col items-center py-6 px-4" style={{ '--hero-stat-delay': `${680 + index * 90}ms` } as React.CSSProperties}>
                <span className={`font-serif text-3xl font-bold ${color} leading-tight`} data-count={value} aria-label={value}>{value}</span>
                <span className="text-text-secondary text-xs font-medium mt-1 text-center">{label}</span>
              </div>))}
          </div>
        </div>
      </div>
    </section>);
}
