import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, CheckCircle2, Globe2, MapPin, ShieldCheck, ZoomIn } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CtaBanner } from '../components/CtaBanner';
import { Lightbox } from '../components/Lightbox';
import { CLINIC, WELCOME_PARAGRAPHS } from '../data/siteData';

export const AboutPage: React.FC = () => {
  const [zoom, setZoom] = useState<{ src: string; alt: string; caption: string } | null>(null);

  return (
    <div>
      <PageHeader
        eyebrow="About The Sparsh Klinic"
        title="World-Class Hair Transplant & Aesthetic Care in Lucknow"
        description="A multispecialty aesthetic, cosmetic, dermatology, and hair transplant centre located in Gomti Nagar, trusted by patients across India and worldwide."
        breadcrumb="About Us"
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-5 lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
              Our Philosophy & Story
            </p>
            <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
              Welcome to Sparsh Hair Transplant Center
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-ink-muted">
              {WELCOME_PARAGRAPHS.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="grid gap-4 pt-4 sm:grid-cols-2">
              {[
                {
                  icon: ShieldCheck,
                  title: 'Experienced Surgical Team',
                  desc: 'Led by Dr. Ankit Kapoor and Dr. (Mrs.) Bhavna Kapoor alongside extensively trained technicians.',
                },
                {
                  icon: Globe2,
                  title: 'International Patient Care',
                  desc: 'Serving guests traveling from the USA, Canada, UK, and Gulf Countries with warmth and care.',
                },
                {
                  icon: Award,
                  title: 'Recognized Excellence',
                  desc: 'Honored with the Times of India & NBT "Icons of Health 2016" award for FUE hair transplantation.',
                },
                {
                  icon: MapPin,
                  title: 'Accessible Prime Location',
                  desc: CLINIC.addressLines.join(', '),
                },
              ].map((item) => (
                <div key={item.title} className="rounded-2xl border border-sand bg-white p-5">
                  <item.icon className="h-5 w-5 text-terracotta" />
                  <h3 className="mt-3 text-sm font-semibold text-ink">{item.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-3">
              <Link
                to="/doctor"
                className="inline-flex items-center gap-2 rounded-full bg-petrol px-5 py-2.5 text-sm font-semibold text-white hover:bg-petrol-dark"
              >
                Meet Our Doctors <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/procedures"
                className="inline-flex items-center gap-2 rounded-full border border-sand bg-white px-5 py-2.5 text-sm font-semibold text-ink hover:border-terracotta hover:text-terracotta"
              >
                Explore Procedures
              </Link>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-sand bg-white p-4">
              <img
                src="/images/hero-clinic-lounge.jpg"
                alt="Modern calm clinic consultation lounge aesthetic"
                className="w-full rounded-2xl object-cover"
              />
              <div className="mt-4 space-y-2 px-2 pb-2">
                <h3 className="font-display text-lg font-semibold text-ink">
                  Comprehensive Multispecialty Care
                </h3>
                {[
                  'FUE, FUT, FoEx & Body Hair Transplants',
                  'Clinical Dermatology (Acne, Pigmentation, Psoriasis, Vitiligo)',
                  'Advanced Lasers (Carbon Peel, Q-Switched, 3-in-1 Hair Reduction, mnRF)',
                  '0% EMI Payment Options & Transparent Consultations',
                ].map((pt) => (
                  <p key={pt} className="flex items-start gap-2 text-sm text-ink-muted">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-petrol" />
                    {pt}
                  </p>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                setZoom({
                  src: '/images/iocnofhealth.jpg',
                  alt: 'Icons of Health 2016 Award',
                  caption: 'Icons of Health 2016 — Times of India & Navbharat Times.',
                })
              }
              className="group relative block w-full overflow-hidden rounded-3xl border border-sand bg-white p-3 text-left"
            >
              <img
                src="/images/iocnofhealth.jpg"
                alt="Icons of Health 2016 press clipping"
                className="max-h-72 w-full rounded-2xl object-contain"
              />
              <span className="mt-2 flex items-center justify-center gap-1.5 text-xs font-medium text-ink-muted group-hover:text-terracotta">
                <ZoomIn className="h-3.5 w-3.5" /> View Icons of Health 2016 Press Clipping
              </span>
            </button>
          </div>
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
