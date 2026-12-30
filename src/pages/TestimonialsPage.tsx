import React from 'react';
import { Globe2, MapPin, Quote } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CtaBanner } from '../components/CtaBanner';
import { TESTIMONIALS } from '../data/siteData';

export const TestimonialsPage: React.FC = () => {
  return (
    <div>
      <PageHeader
        eyebrow="Patient Experiences"
        title="Testimonials"
        description="Real feedback from patients who traveled from Lucknow, Jaipur, Allahabad, and Dubai to entrust their care to The Sparsh Klinic."
        breadcrumb="Testimonials"
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          {TESTIMONIALS.map((t) => (
            <article
              key={t.name}
              className="flex flex-col justify-between rounded-3xl border border-sand bg-white p-7 sm:p-8 card-hover"
            >
              <div>
                <div className="flex items-center justify-between">
                  <Quote className="h-8 w-8 text-terracotta/50" />
                  <span className="rounded-full bg-petrol-soft px-3 py-1 text-xs font-semibold text-petrol">
                    {t.procedure}
                  </span>
                </div>
                <p className="mt-5 font-display text-lg leading-relaxed text-ink sm:text-xl">
                  “{t.quote}”
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-sand pt-4">
                <div>
                  <p className="text-base font-semibold text-ink">{t.name}</p>
                  <p className="inline-flex items-center gap-1 text-xs text-ink-muted">
                    {t.location.includes('UAE') ? (
                      <Globe2 className="h-3.5 w-3.5 text-terracotta" />
                    ) : (
                      <MapPin className="h-3.5 w-3.5 text-terracotta" />
                    )}
                    {t.location}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaBanner title="Begin your own restoration journey with us" />
    </div>
  );
};
