import type { LucideIcon } from 'lucide-react';
import { ArrowRight, Sparkles } from 'lucide-react';
import LocalizedLink from '../../localization/LocalizedLink';

type HeroAction = {
  label: string;
  to: string;
};

type PageHeroProps = {
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  icon?: LucideIcon;
  primaryAction?: HeroAction;
  secondaryAction?: HeroAction;
};

export default function PageHero({
  eyebrow,
  title,
  highlight,
  description,
  icon: Icon = Sparkles,
  primaryAction,
  secondaryAction,
}: PageHeroProps) {
  return (
    <section className="relative pt-32 pb-16 sm:pt-40 sm:pb-24 px-4 overflow-hidden bg-bg">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-leia/5 pointer-events-none" />
      <div className="absolute top-20 right-20 w-96 h-96 orb bg-primary/8 pointer-events-none" />
      <div className="max-w-5xl mx-auto relative text-center">
        <div className="section-tag mx-auto mb-6">
          <Icon size={12} />
          <span>{eyebrow}</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold text-text-primary leading-tight mb-6 text-balance w-full max-w-full [overflow-wrap:anywhere] [hyphens:none]">
          {title}{' '}
          <span className="gradient-text italic">{highlight}</span>
        </h1>
        <p className="text-text-secondary text-lg sm:text-xl leading-relaxed max-w-3xl mx-auto font-light [overflow-wrap:anywhere] [hyphens:none]">
          {description}
        </p>
        {(primaryAction || secondaryAction) && (
          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
            {primaryAction && (
              <LocalizedLink to={primaryAction.to} className="btn-primary justify-center min-h-11">
                {primaryAction.label}
                <ArrowRight size={16} />
              </LocalizedLink>
            )}
            {secondaryAction && (
              <LocalizedLink to={secondaryAction.to} className="btn-secondary justify-center min-h-11">
                {secondaryAction.label}
              </LocalizedLink>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
