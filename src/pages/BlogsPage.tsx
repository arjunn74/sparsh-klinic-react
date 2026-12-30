import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Clock } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CtaBanner } from '../components/CtaBanner';
import { BLOG_ARTICLES, BlogArticle } from '../data/siteData';

export const BlogsPage: React.FC = () => {
  const [selected, setSelected] = useState<BlogArticle | null>(null);

  return (
    <div>
      <PageHeader
        eyebrow="Insights & Guides"
        title="Blogs & Patient Education"
        description="Informative articles on hair transplant techniques (FUE & FUT), new restoration trends in Lucknow, and realistic expectations for hair loss medications."
        breadcrumb="Blogs"
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {selected ? (
          <article className="mx-auto max-w-3xl rounded-3xl border border-sand bg-white p-6 sm:p-10 editorial-shadow animate-fade-in-up">
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-petrol transition hover:text-terracotta"
            >
              <ArrowLeft className="h-4 w-4" /> Back to all articles
            </button>

            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-medium text-ink-muted">
              <span className="rounded-full bg-terracotta-soft px-3 py-1 font-semibold text-terracotta">
                {selected.category}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" /> {selected.readTime}
              </span>
            </div>

            <h2 className="mt-4 font-display text-2xl font-semibold text-ink sm:text-3xl">
              {selected.title}
            </h2>
            <p className="mt-3 text-base font-medium text-ink-muted">{selected.excerpt}</p>

            <div className="mt-6 space-y-4 border-t border-sand pt-6 text-[15px] leading-relaxed text-ink-muted">
              {selected.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-petrol/20 bg-petrol-soft p-6">
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-petrol">
                Key Takeaways
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-ink">
                {selected.keyTakeaways.map((k) => (
                  <li key={k} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-petrol" />
                    <span>{k}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ) : (
          <div className="grid gap-7 md:grid-cols-3">
            {BLOG_ARTICLES.map((article) => (
              <article
                key={article.slug}
                className="flex flex-col rounded-3xl border border-sand bg-white p-6 card-hover"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="rounded-full bg-petrol-soft px-3 py-1 font-semibold text-petrol">
                    {article.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-ink-muted">
                    <Clock className="h-3.5 w-3.5" /> {article.readTime}
                  </span>
                </div>
                <div className="mt-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-terracotta-soft text-terracotta">
                  <BookOpen className="h-5 w-5" />
                </div>
                <h2 className="mt-4 font-display text-xl font-semibold leading-snug text-ink">
                  {article.title}
                </h2>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-muted">
                  {article.excerpt}
                </p>
                <button
                  type="button"
                  onClick={() => setSelected(article)}
                  className="mt-5 inline-flex items-center gap-1.5 border-t border-sand/80 pt-4 text-sm font-semibold text-terracotta transition hover:text-terracotta-dark"
                >
                  Read article <ArrowRight className="h-4 w-4" />
                </button>
              </article>
            ))}
          </div>
        )}
      </section>

      <CtaBanner />
    </div>
  );
};
