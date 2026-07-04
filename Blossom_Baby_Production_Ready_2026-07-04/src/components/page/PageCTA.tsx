import { ArrowRight, Sparkles } from 'lucide-react';
import LocalizedLink from '../../localization/LocalizedLink';

type PageCTAProps = {
  id?: string;
  title: string;
  description: string;
  label: string;
  to: string;
};

export default function PageCTA({ id, title, description, label, to }: PageCTAProps) {
  return (
    <section id={id} className="section-padding bg-white">
      <div className="max-w-5xl mx-auto text-center p-7 sm:p-12 lg:p-16 rounded-4xl bg-gradient-to-br from-primary/8 via-bg to-leia/8 border border-primary/15">
        <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-6">
          <Sparkles size={25} />
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-text-primary mb-4">{title}</h2>
        <p className="text-text-secondary text-lg max-w-2xl mx-auto mb-8">{description}</p>
        <LocalizedLink to={to} className="btn-primary inline-flex items-center justify-center gap-2 min-h-11">
          {label}
          <ArrowRight size={16} />
        </LocalizedLink>
      </div>
    </section>
  );
}
