import React, { useState } from 'react';
import { Award, Calendar, ZoomIn } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CtaBanner } from '../components/CtaBanner';
import { Lightbox } from '../components/Lightbox';

export const NewsPage: React.FC = () => {
  const [zoom, setZoom] = useState<{ src: string; alt: string; caption: string } | null>(null);

  return (
    <div>
      <PageHeader
        eyebrow="Press & Milestones"
        title="NEWS & Recognition"
        description="Awards, press features, continuing medical education, and clinic highlights from The Sparsh Klinic, Lucknow."
        breadcrumb="NEWS"
      />

      <section className="mx-auto max-w-7xl space-y-10 px-4 py-14 sm:px-6 lg:px-8">
        {/* Icons of Health 2016 */}
        <article className="grid gap-8 rounded-3xl border border-sand bg-white p-6 sm:p-9 editorial-shadow lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-terracotta-soft px-3.5 py-1 text-xs font-semibold text-terracotta">
                <Award className="h-3.5 w-3.5" /> Icons of Health 2016
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-ink-muted">
                <Calendar className="h-3.5 w-3.5" /> April 10, 2016 · Hotel Taj, Lucknow
              </span>
            </div>
            <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
              Dr. Ankit Kapoor Honored with “Icons of Health” Award
            </h2>
            <p className="text-base leading-relaxed text-ink-muted">
              On Sunday, April 10, 2016, Hon. Governor of Uttar Pradesh Shri Ram Naik honored 28 distinguished doctors at the <strong>Icons of Health</strong> event jointly organized by <em>The Times of India</em> and <em>Navbharat Times</em> at Hotel Taj, Lucknow.
            </p>
            <p className="text-base leading-relaxed text-ink-muted">
              Dr. Ankit Kapoor of The Sparsh Klinic, Lucknow received the Certificate of Excellence for his outstanding contribution to the field of hair transplantation — recognized as a pioneer of stitch-less FUE hair transplant in Central and Eastern Uttar Pradesh.
            </p>
          </div>
          <div className="lg:col-span-5">
            <button
              type="button"
              onClick={() =>
                setZoom({
                  src: '/images/iocnofhealth.jpg',
                  alt: 'Icons of Health 2016 Press Clipping',
                  caption: 'Times of India & Navbharat Times Icons of Health 2016 — Hon. Governor Shri Ram Naik awarding Dr. Ankit Kapoor.',
                })
              }
              className="group block w-full overflow-hidden rounded-2xl border border-sand bg-cream p-2.5 text-center"
            >
              <img
                src="/images/iocnofhealth.jpg"
                alt="Icons of Health 2016 newspaper feature"
                className="mx-auto max-h-96 rounded-xl object-contain transition group-hover:scale-[1.02]"
              />
              <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-petrol group-hover:text-terracotta">
                <ZoomIn className="h-3.5 w-3.5" /> Click to read full press clipping
              </span>
            </button>
          </div>
        </article>

        {/* BMJ Masterclass */}
        <article className="grid gap-8 rounded-3xl border border-sand bg-white p-6 sm:p-9 lg:grid-cols-12 lg:items-center">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <button
              type="button"
              onClick={() =>
                setZoom({
                  src: '/images/certificate.jpg',
                  alt: 'BMJ Certificate of Participation - Dr. Ankit Kapoor',
                  caption: 'BMJ Masterclass Webinar series on Psoriasis — February – March 2021.',
                })
              }
              className="group block w-full overflow-hidden rounded-2xl border border-sand bg-cream p-2.5 text-center"
            >
              <img
                src="/images/certificate.jpg"
                alt="BMJ Masterclass Certificate of Participation"
                className="mx-auto w-full rounded-xl object-contain transition group-hover:scale-[1.02]"
              />
              <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-petrol group-hover:text-terracotta">
                <ZoomIn className="h-3.5 w-3.5" /> Click to enlarge certificate
              </span>
            </button>
          </div>
          <div className="order-1 space-y-4 lg:order-2 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-petrol-soft px-3.5 py-1 text-xs font-semibold text-petrol">
                <Award className="h-3.5 w-3.5" /> BMJ Masterclass
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-ink-muted">
                <Calendar className="h-3.5 w-3.5" /> February – March 2021
              </span>
            </div>
            <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
              BMJ Certificate of Participation — Psoriasis Series
            </h2>
            <p className="text-base leading-relaxed text-ink-muted">
              Continuing medical education remains central to our clinical practice. Dr. Ankit Kapoor completed the BMJ Masterclass Webinar series on Psoriasis (India & South Asia), keeping dermatological care at The Sparsh Klinic aligned with modern evidence-based guidelines.
            </p>
          </div>
        </article>
      </section>

      <CtaBanner />
      <Lightbox
        src={zoom?.src ?? null}
        alt={zoom?.alt}
        caption={zoom?.caption}
        onClose={() => setZoom(null)}
      />
    </div>
  );
};
