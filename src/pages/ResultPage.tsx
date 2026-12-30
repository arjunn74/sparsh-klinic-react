import React, { useState } from 'react';
import { ZoomIn } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CtaBanner } from '../components/CtaBanner';
import { Lightbox } from '../components/Lightbox';

const GALLERY_ITEMS = [
  {
    src: '/images/procedure0.jpg',
    title: 'Follicular Unit Micro Grafting — Before & After',
    category: 'Real Clinical Case',
    caption: 'Intra-operative recipient placement and before/after density restoration.',
  },
  {
    src: '/images/hero-clinic-lounge.jpg',
    title: 'Calm Consultation Experience',
    category: 'Illustrative Visual',
    caption: 'Editorial representation of the calm, private consultation environment.',
  },
  {
    src: '/images/hero-treatment-room.jpg',
    title: 'Modern Dermatology & Hair Care Suite',
    category: 'Illustrative Visual',
    caption: 'Editorial representation of clean clinical infrastructure and microscopic evaluation.',
  },
];

export const ResultPage: React.FC = () => {
  const [selected, setSelected] = useState<(typeof GALLERY_ITEMS)[number] | null>(null);

  return (
    <div>
      <PageHeader
        eyebrow="Patient Outcomes"
        title="Result Gallery"
        description="Before-and-after visuals and clinic infrastructure snapshots from The Sparsh Klinic, Lucknow. Click any image to inspect in full view."
        breadcrumb="Result Gallery"
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {GALLERY_ITEMS.map((item) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setSelected(item)}
              className="group flex flex-col overflow-hidden rounded-3xl border border-sand bg-white text-left card-hover"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream">
                <img
                  src={item.src}
                  alt={item.title}
                  className={`h-full w-full transition duration-500 group-hover:scale-105 ${
                    item.category === 'Real Clinical Case' ? 'object-contain p-2' : 'object-cover'
                  }`}
                />
                <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-midnight/80 text-white opacity-90 transition group-hover:bg-terracotta">
                  <ZoomIn className="h-4 w-4" />
                </span>
              </div>
              <div className="p-5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-terracotta">
                  {item.category}
                </p>
                <h2 className="mt-1 font-display text-lg font-semibold text-ink">{item.title}</h2>
                <p className="mt-1.5 text-sm text-ink-muted">{item.caption}</p>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-sand bg-cream-dark/60 p-6 text-sm text-ink-muted">
          <strong className="text-ink">Note on Privacy:</strong> Additional case-matched before-and-after photographs tailored to your hair loss stage, skin type, or procedure are shared privately during your in-person or online consultation.
        </div>
      </section>

      <CtaBanner title="Request case-matched results during your consultation" />
      <Lightbox
        src={selected?.src ?? null}
        alt={selected?.title}
        caption={selected ? `${selected.title} — ${selected.caption}` : undefined}
        onClose={() => setSelected(null)}
      />
    </div>
  );
};
