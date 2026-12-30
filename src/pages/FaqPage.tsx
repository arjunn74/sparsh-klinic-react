import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CtaBanner } from '../components/CtaBanner';
import { FAQS } from '../data/siteData';

const CATEGORIES = ['All', 'Candidacy', 'Techniques', 'Growth & Recovery', 'Cost & EMI', 'Consultation'];

export const FaqPage: React.FC = () => {
  const [category, setCategory] = useState('All');
  const [openIndex, setOpenIndex] = useState<number>(0);

  const visible = category === 'All' ? FAQS : FAQS.filter((f) => f.category === category);

  return (
    <div>
      <PageHeader
        eyebrow="Patient Questions"
        title="Frequently Asked Questions"
        description="Clear, honest answers on hair transplant candidacy, FUE vs. FUT, hair growth timelines, medications, cost factors, and consultations."
        breadcrumb="FAQ"
      />

      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => {
                setCategory(c);
                setOpenIndex(0);
              }}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                category === c
                  ? 'bg-petrol text-white shadow'
                  : 'border border-sand bg-white text-ink hover:border-terracotta hover:text-terracotta'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {visible.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-sand bg-white transition"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-terracotta">
                      {faq.category}
                    </span>
                    <h2 className="mt-1 font-display text-lg font-semibold text-ink">
                      {faq.question}
                    </h2>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-petrol transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-terracotta' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-sand/70 bg-cream/60 px-6 py-4 text-sm leading-relaxed text-ink-muted animate-fade-in">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <CtaBanner title="Still have a question about your hair or skin?" />
    </div>
  );
};
