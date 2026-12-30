import React, { useState } from 'react';
import { Award, CheckCircle2, GraduationCap, Stethoscope, Users, ZoomIn } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CtaBanner } from '../components/CtaBanner';
import { Lightbox } from '../components/Lightbox';
import { DOCTORS } from '../data/siteData';

export const DoctorPage: React.FC = () => {
  const [zoom, setZoom] = useState<{ src: string; alt: string; caption: string } | null>(null);

  return (
    <div>
      <PageHeader
        eyebrow="Medical Leadership"
        title="Meet Our Doctors & Surgical Team"
        description="Qualified MD Dermatologists and dermatosurgical specialists backed by an extensively trained hair restoration technical team in Lucknow."
        breadcrumb="Doctors"
      />

      <section className="mx-auto max-w-7xl space-y-10 px-4 py-14 sm:px-6 lg:px-8">
        {DOCTORS.map((doc) => (
          <article
            key={doc.id}
            className="grid gap-8 rounded-3xl border border-sand bg-white p-6 sm:p-9 editorial-shadow lg:grid-cols-12 lg:items-start"
          >
            <div className="lg:col-span-4">
              {doc.image ? (
                <div className="overflow-hidden rounded-2xl border border-sand bg-cream p-2.5">
                  <img
                    src={doc.image}
                    alt={doc.name}
                    className="mx-auto w-full max-w-xs rounded-xl object-cover"
                  />
                </div>
              ) : (
                <div className="flex aspect-[4/3] flex-col items-center justify-center rounded-2xl border border-sand bg-gradient-to-br from-petrol-soft to-cream p-8 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-petrol text-white shadow">
                    <Stethoscope className="h-8 w-8" />
                  </div>
                  <p className="mt-4 font-display text-xl font-semibold text-ink">{doc.name}</p>
                  <p className="mt-1 text-xs font-medium text-petrol">{doc.credentials}</p>
                </div>
              )}
            </div>
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-terracotta-soft px-3.5 py-1 text-xs font-semibold text-terracotta">
                <GraduationCap className="h-3.5 w-3.5" /> {doc.credentials}
              </span>
              <h2 className="mt-3 font-display text-2xl font-semibold text-ink sm:text-3xl">
                {doc.name}
              </h2>
              <p className="mt-1 text-sm font-medium text-petrol">{doc.role}</p>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">{doc.summary}</p>
              <ul className="mt-6 space-y-2.5 border-t border-sand pt-5">
                {doc.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-sm text-ink-muted">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-petrol" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}

        {/* Technical Team Card */}
        <div className="rounded-3xl border border-sand bg-petrol-soft/70 p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-petrol text-white">
              <Users className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-display text-xl font-semibold text-ink">
                Extensively Trained Hair Transplant Team
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
                The team of Dr. Ankit Kapoor and Dr. (Mrs.) Bhavna Kapoor is comprised of well-trained technicians who have gone through extensive training and bring long experience in follicular unit dissection, handling, and implantation — maintaining high graft survival, hygiene, and patient comfort.
              </p>
            </div>
          </div>
        </div>

        {/* Credentials & Awards */}
        <div className="grid gap-6 md:grid-cols-2">
          <button
            type="button"
            onClick={() =>
              setZoom({
                src: '/images/iocnofhealth.jpg',
                alt: 'Icons of Health 2016 - Dr. Ankit Kapoor',
                caption: 'Icons of Health 2016 Award — Presented by Hon. Governor Shri Ram Naik at Hotel Taj, Lucknow.',
              })
            }
            className="group rounded-3xl border border-sand bg-white p-5 text-left card-hover"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-terracotta">
              <Award className="h-3.5 w-3.5" /> Press Recognition
            </span>
            <h3 className="mt-1 font-display text-lg font-semibold text-ink">
              Icons of Health 2016 — Times of India & NBT
            </h3>
            <img
              src="/images/iocnofhealth.jpg"
              alt="Icons of Health 2016 Award"
              className="mt-4 max-h-80 w-full rounded-xl bg-cream object-contain p-1"
            />
            <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-petrol group-hover:text-terracotta">
              <ZoomIn className="h-3.5 w-3.5" /> Click to enlarge
            </span>
          </button>

          <button
            type="button"
            onClick={() =>
              setZoom({
                src: '/images/certificate.jpg',
                alt: 'BMJ Certificate of Participation',
                caption: 'BMJ Masterclass Webinar series on Psoriasis (February – March 2021) — Dr. Ankit Kapoor.',
              })
            }
            className="group rounded-3xl border border-sand bg-white p-5 text-left card-hover"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-petrol">
              <Award className="h-3.5 w-3.5" /> Continuing Medical Education
            </span>
            <h3 className="mt-1 font-display text-lg font-semibold text-ink">
              BMJ Masterclass — Psoriasis (2021)
            </h3>
            <img
              src="/images/certificate.jpg"
              alt="BMJ Masterclass Certificate"
              className="mt-4 max-h-80 w-full rounded-xl bg-cream object-contain p-1"
            />
            <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-petrol group-hover:text-terracotta">
              <ZoomIn className="h-3.5 w-3.5" /> Click to enlarge
            </span>
          </button>
        </div>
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
