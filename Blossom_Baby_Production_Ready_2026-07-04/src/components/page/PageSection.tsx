import type { LucideIcon } from 'lucide-react';
import { ArrowRight } from 'lucide-react';
import LocalizedLink from '../../localization/LocalizedLink';

export type PageSectionItem = {
  title: string;
  description: string;
  meta?: string;
  icon?: LucideIcon;
  to?: string;
  actionLabel?: string;
};

type PageSectionProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  items?: PageSectionItem[];
  tone?: 'white' | 'soft';
};

export default function PageSection({
  id,
  eyebrow,
  title,
  description,
  items = [],
  tone = 'white',
}: PageSectionProps) {
  return (
    <section id={id} className={`section-padding relative overflow-hidden ${tone === 'white' ? 'bg-white' : 'bg-bg'}`}>
      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-10 sm:mb-12">
          {eyebrow && <div className="section-tag mx-auto mb-6">{eyebrow}</div>}
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-text-primary leading-tight mb-5 [overflow-wrap:anywhere] [hyphens:none]">
            {title}
          </h2>
          {description && (
            <p className="text-text-secondary text-lg leading-relaxed max-w-3xl mx-auto">
              {description}
            </p>
          )}
        </div>

        {items.length > 0 && (
          <div className={`grid gap-6 ${items.length === 2 ? 'md:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
            {items.map(({ title: itemTitle, description: itemDescription, meta, icon: Icon, to, actionLabel }) => (
              <article key={itemTitle} className="card-base p-6 sm:p-7 hover:shadow-float transition-all duration-300">
                {Icon && (
                  <div className="w-11 h-11 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-5">
                    <Icon size={21} />
                  </div>
                )}
                <h3 className="font-serif text-2xl font-bold text-text-primary mb-3">{itemTitle}</h3>
                {meta && <p className="text-primary text-xs font-semibold uppercase tracking-wide mb-3">{meta}</p>}
                <p className="text-text-secondary leading-relaxed">{itemDescription}</p>
                {to && actionLabel && (
                  <LocalizedLink to={to} className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:text-primary-dark">
                    {actionLabel}
                    <ArrowRight size={15} />
                  </LocalizedLink>
                )}
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
