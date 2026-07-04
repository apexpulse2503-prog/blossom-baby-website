import { useParams } from 'react-router-dom';
import LocalizedLink from '../localization/LocalizedLink';
import { tr } from '../localization/runtime';
import { findKnowledgeArticle, getRelatedArticles } from '../seo/contentRegistry';
import NotFoundPage from './NotFoundPage';
import AbstractVisual from '../components/AbstractVisual';
import { ShieldCheck } from 'lucide-react';

export default function ArticlePage() {
  const { category = '', slug = '' } = useParams();
  const article = findKnowledgeArticle(category, slug);

  if (!article) return <NotFoundPage />;

  const related = getRelatedArticles(article);
  return (
    <article className="pt-32 sm:pt-40 pb-24 px-4 bg-bg">
      <header className="max-w-4xl mx-auto text-center mb-14">
        <div className="section-tag mx-auto mb-6">{article.category}</div>
        <h1 className="font-serif text-4xl sm:text-6xl font-bold text-text-primary mb-6">
          {article.title}
        </h1>
        <p className="text-text-secondary text-xl leading-relaxed">
          {article.description}
        </p>
        <p className="text-text-muted text-sm mt-5">
          {article.authorName} · {article.publishedAt} · {article.readingTimeMinutes}{' '}
          {tr('seo.article.minutes')}
        </p>
      </header>

      <div className="max-w-4xl mx-auto mb-8 rounded-4xl overflow-hidden shadow-card border border-white/70">
        <AbstractVisual variant="knowledge-library" title={article.title} className="h-56 sm:h-72" />
      </div>

      <div className="max-w-3xl mx-auto card-base p-7 sm:p-10 space-y-5">
        {article.bodySource.split('\n\n').map((paragraph) =>
          paragraph.startsWith('## ') ? (
            <h2 key={paragraph} className="font-serif text-2xl sm:text-3xl font-bold text-text-primary pt-3 first:pt-0">
              {paragraph.slice(3)}
            </h2>
          ) : (
            <p key={paragraph} className="text-text-secondary leading-relaxed">
              {paragraph}
            </p>
          ),
        )}
        <aside className="mt-8 rounded-2xl bg-accent/10 border border-accent/25 p-5 flex gap-3">
          <ShieldCheck className="text-accent-dark shrink-0 mt-0.5" size={20} />
          <p className="text-text-secondary text-sm leading-relaxed">{article.disclaimer}</p>
        </aside>
      </div>

      {related.length > 0 && (
        <aside className="max-w-3xl mx-auto mt-10">
          <h2 className="font-serif text-2xl font-bold text-text-primary mb-5">
            {tr('seo.article.related')}
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {related.map((item) => (
              <LocalizedLink
                key={item.slug}
                to={`/knowledge/${item.category}/${item.slug}`}
                className="card-base p-5"
              >
                <span className="font-semibold text-text-primary">{item.title}</span>
              </LocalizedLink>
            ))}
          </div>
        </aside>
      )}
    </article>
  );
}
