import { FileText } from 'lucide-react';
import PageHero from '../components/page/PageHero';
import LocalizedLink from '../localization/LocalizedLink';
import { tr } from '../localization/runtime';
import type { LegalDocument } from '../legal/legalDocuments';

type LegalPageProps = {
  document: LegalDocument;
};

export default function LegalPage({ document }: LegalPageProps) {
  return (
    <>
      <PageHero
        eyebrow={tr('legal.common.eyebrow')}
        title={document.title}
        highlight=""
        description={document.description}
        icon={FileText}
      />

      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="card-base p-6 sm:p-7 mb-6">
            <p className="text-sm font-semibold text-text-primary">
              {document.updatedLabel}
            </p>
            <p className="text-text-secondary mt-1">{document.updatedDate}</p>
          </div>

          <div className="space-y-6">
            {document.sections.map(({ heading, paragraphs }) => (
              <article key={heading} className="card-base p-7">
                <h2 className="font-serif text-2xl font-bold text-text-primary mb-3 break-words [hyphens:auto]">
                  {heading}
                </h2>
                <div className="space-y-3">
                  {paragraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-text-secondary leading-relaxed break-words [hyphens:auto]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <section className="card-base p-7 mt-6">
            <h2 className="font-serif text-2xl font-bold text-text-primary mb-3">
              {tr('legal.contacts.heading')}
            </h2>
            <p className="text-text-secondary leading-relaxed mb-5">
              {tr('legal.contacts.introduction')}
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {document.contacts.map(({ label, description, to }) => (
                <LocalizedLink
                  key={label}
                  to={to}
                  className="rounded-2xl border border-text-primary/10 p-5 transition-colors hover:border-primary/30"
                >
                  <span className="block font-semibold text-text-primary mb-1">
                    {label}
                  </span>
                  <span className="block text-sm text-text-secondary leading-relaxed">
                    {description}
                  </span>
                </LocalizedLink>
              ))}
            </div>
          </section>
        </div>
      </section>
    </>
  );
}
