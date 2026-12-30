import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Calendar,
  CheckCircle2,
  ChevronRight,
  CreditCard,
  Globe2,
  Landmark,
  Quote,
  Sparkles,
  Tag,
  ZoomIn,
} from 'lucide-react';
import { HeroCarousel } from '../components/HeroCarousel';
import { VideoCard } from '../components/VideoCard';
import { Lightbox } from '../components/Lightbox';
import { CtaBanner } from '../components/CtaBanner';
import {
  HOME_VIDEOS,
  PROCEDURES_PARAGRAPHS,
  PROCEDURE_SIDEBAR_LINKS,
  TESTIMONIALS,
  WELCOME_PARAGRAPHS,
} from '../data/siteData';

export const HomePage: React.FC = () => {
  const [zoom, setZoom] = useState<{ src: string; alt: string; caption: string } | null>(null);

  return (
    <div>
      <HeroCarousel />

      {/* Prominent Icons of Health 2016 Spotlight */}
      <section
        id="icons-of-health"
        className="relative overflow-hidden border-b border-sand bg-gradient-to-br from-[#fdf8f2] via-white to-petrol-soft/60 py-14 lg:py-16"
      >
        <div
          className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-terracotta/10 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 rounded-3xl border border-[#e3d2bc] bg-white p-6 shadow-[0_24px_60px_-28px_rgba(16,28,36,0.25)] sm:p-9 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-terracotta px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-white shadow-sm">
                  <Award className="h-3.5 w-3.5" /> Major Honor · 2016
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-sand bg-cream px-3 py-1 text-xs font-semibold text-petrol">
                  The Times of India &amp; Navbharat Times
                </span>
              </div>

              <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
                Honored as an <span className="text-terracotta">“Icon of Health”</span> by the Governor of Uttar Pradesh
              </h2>

              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                On Sunday, <strong className="text-ink">April 10, 2016</strong>, Hon. Governor{' '}
                <strong className="text-ink">Shri Ram Naik</strong> honored 28 distinguished doctors at Hotel Taj, Lucknow during the <em>Icons of Health</em> ceremony jointly hosted by <em>The Times of India</em> and <em>Navbharat Times</em>.{' '}
                <strong className="text-ink">Dr. Ankit Kapoor</strong> of The Sparsh Klinic received the Certificate of Excellence for his pioneering work in{' '}
                <strong className="text-ink">stitch-less FUE hair transplantation</strong> in Central and Eastern Uttar Pradesh.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-sand bg-cream p-3.5">
                  <Landmark className="h-4 w-4 text-terracotta" />
                  <p className="mt-2 text-xs font-semibold text-ink">Shri Ram Naik</p>
                  <p className="text-[11px] text-ink-muted">Hon. Governor of UP</p>
                </div>
                <div className="rounded-2xl border border-sand bg-cream p-3.5">
                  <Calendar className="h-4 w-4 text-terracotta" />
                  <p className="mt-2 text-xs font-semibold text-ink">April 10, 2016</p>
                  <p className="text-[11px] text-ink-muted">Hotel Taj, Lucknow</p>
                </div>
                <div className="rounded-2xl border border-sand bg-cream p-3.5">
                  <Award className="h-4 w-4 text-terracotta" />
                  <p className="mt-2 text-xs font-semibold text-ink">1 of 28 Doctors</p>
                  <p className="text-[11px] text-ink-muted">Certificate of Excellence</p>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setZoom({
                      src: '/images/iocnofhealth.jpg',
                      alt: 'Icons of Health Award 2016 - Dr. Ankit Kapoor',
                      caption:
                        'Icons of Health 2016 — Times of India & Navbharat Times press coverage honoring Dr. Ankit Kapoor of The Sparsh Klinic, Lucknow (April 10, 2016).',
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-petrol px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-petrol-dark"
                >
                  <ZoomIn className="h-4 w-4" /> View Full Award Clipping
                </button>
                <Link
                  to="/news"
                  className="inline-flex items-center gap-1.5 rounded-full border border-sand bg-white px-5 py-2.5 text-sm font-semibold text-ink transition hover:border-terracotta hover:text-terracotta"
                >
                  Read Press Story <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <button
                type="button"
                onClick={() =>
                  setZoom({
                    src: '/images/iocnofhealth.jpg',
                    alt: 'Icons of Health 2016 award ceremony and press feature',
                    caption:
                      'Icons of Health 2016 — Hon. Governor Shri Ram Naik presenting the Certificate of Excellence to Dr. Ankit Kapoor.',
                  })
                }
                className="group relative block w-full overflow-hidden rounded-2xl border-2 border-[#e3d2bc] bg-[#fdf8f2] p-2 text-center shadow-lg transition hover:border-terracotta"
              >
                <img
                  src="/images/iocnofhealth.jpg"
                  alt="Icons of Health 2016 press clipping featuring Dr. Ankit Kapoor and Hon. Governor Shri Ram Naik"
                  className="mx-auto max-h-[430px] w-full rounded-xl object-contain transition duration-300 group-hover:scale-[1.015]"
                />
                <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-petrol group-hover:text-terracotta">
                  <ZoomIn className="h-3.5 w-3.5" /> Authentic Press Coverage · Click to Enlarge
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Welcome & Quick Procedure Navigation */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Quick Rail */}
          <aside className="space-y-6 lg:col-span-4 xl:col-span-3">
            {/* Editorial 0% EMI Card */}
            <Link
              to="/hair-transplant-emi"
              className="group block overflow-hidden rounded-2xl border border-sand bg-white card-hover"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-cream">
                <img
                  src="/images/emi-editorial.jpg"
                  alt="Flexible 0% EMI healthcare payment options"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-midnight/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur">
                  0% EMI Available
                </span>
              </div>
              <div className="p-4">
                <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
                  <CreditCard className="h-4 w-4 text-terracotta" /> Flexible Payment Plans
                </p>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                  Transparent monthly installment options to make your care accessible.
                </p>
                <p className="mt-2.5 text-xs font-semibold text-terracotta transition group-hover:translate-x-0.5">
                  Explore 0% EMI →
                </p>
              </div>
            </Link>

            {/* Procedure Details Navigation */}
            <div className="rounded-2xl border border-sand bg-white p-5">
              <h2 className="font-sans text-xs font-bold uppercase tracking-[0.18em] text-petrol">
                Procedure Details
              </h2>
              <ul className="mt-3 divide-y divide-sand/70">
                {PROCEDURE_SIDEBAR_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="group flex items-center justify-between py-2.5 text-sm font-medium text-ink transition hover:text-terracotta"
                    >
                      <span>{item.label}</span>
                      <ChevronRight className="h-4 w-4 text-sand transition group-hover:translate-x-0.5 group-hover:text-terracotta" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Editorial Special Offers Card */}
            <Link
              to="/offers"
              className="group block overflow-hidden rounded-2xl border border-sand bg-white card-hover"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-cream">
                <img
                  src="/images/offers-editorial.jpg"
                  alt="Seasonal skin, laser, and hair care packages"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-terracotta px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white shadow-sm">
                  <Tag className="h-3 w-3" /> Seasonal
                </span>
              </div>
              <div className="p-4">
                <p className="font-display text-lg font-semibold text-ink">
                  Clinic Packages &amp; Offers
                </p>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                  Ask our desk about current hair, skin, and laser combo packages.
                </p>
                <p className="mt-2.5 text-xs font-semibold text-terracotta transition group-hover:translate-x-0.5">
                  View offers →
                </p>
              </div>
            </Link>
          </aside>

          {/* Main Welcome Column */}
          <div className="space-y-12 lg:col-span-8 xl:col-span-9">
            {/* Welcome Card */}
            <article className="rounded-3xl border border-sand bg-white p-6 sm:p-9 editorial-shadow">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
                Welcome to Sparsh Hair Transplant Center
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-ink sm:text-3xl">
                Trusted Hair Transplant &amp; Aesthetic Care in Gomti Nagar, Lucknow
              </h2>

              <div className="mt-7 grid gap-7 md:grid-cols-12 md:items-start">
                <div className="md:col-span-4">
                  <div className="overflow-hidden rounded-2xl border border-sand bg-cream p-2.5">
                    <img
                      src="/images/dr-ankit-portrait.jpg"
                      alt="Dr. Ankit Kapoor - MBBS, MD, Dermatosurgery"
                      className="w-full rounded-xl object-cover"
                    />
                    <div className="px-1 pb-1 pt-3 text-center">
                      <p className="font-display text-base font-semibold text-ink">Dr. Ankit Kapoor</p>
                      <p className="text-[11px] font-semibold text-petrol">MBBS, MD · Dermatosurgery</p>
                      <p className="text-[11px] text-ink-muted">Hair Transplant &amp; Cosmetic Surgery</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4 text-[15px] leading-relaxed text-ink-muted md:col-span-8">
                  {WELCOME_PARAGRAPHS.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                  <div className="flex flex-wrap gap-3 pt-2">
                    <Link
                      to="/about"
                      className="inline-flex items-center gap-1.5 rounded-full bg-petrol px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-petrol-dark"
                    >
                      Read more about us <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      to="/doctor"
                      className="inline-flex items-center gap-1.5 rounded-full border border-sand px-5 py-2.5 text-sm font-semibold text-ink transition hover:border-petrol hover:text-petrol"
                    >
                      Meet Dr. Ankit &amp; Dr. Bhavna Kapoor
                    </Link>
                  </div>
                </div>
              </div>

              <div className="mt-8 grid gap-4 border-t border-sand pt-6 sm:grid-cols-3">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-petrol" />
                  <div>
                    <p className="text-sm font-semibold text-ink">Qualified Specialists</p>
                    <p className="text-xs text-ink-muted">Led by MD Dermatologists &amp; Dermatosurgeon</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Globe2 className="mt-0.5 h-5 w-5 shrink-0 text-petrol" />
                  <div>
                    <p className="text-sm font-semibold text-ink">Global Reputation</p>
                    <p className="text-xs text-ink-muted">Patients from USA, Canada, UK &amp; Gulf</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-petrol" />
                  <div>
                    <p className="text-sm font-semibold text-ink">All-in-One Centre</p>
                    <p className="text-xs text-ink-muted">Hair Transplant, Dermatology &amp; Lasers</p>
                  </div>
                </div>
              </div>
            </article>

            {/* Hair Transplant Procedures Section */}
            <article className="rounded-3xl border border-sand bg-white p-6 sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-petrol">
                Hair Transplant Procedures
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-ink sm:text-3xl">
                FUT, FUE, FoEx &amp; Body Hair Transplantation
              </h2>
              <div className="mt-7 grid gap-7 md:grid-cols-12 md:items-start">
                <div className="space-y-4 text-[15px] leading-relaxed text-ink-muted md:col-span-8">
                  {PROCEDURES_PARAGRAPHS.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                  <div className="flex flex-wrap gap-3 pt-2">
                    <Link
                      to="/fue"
                      className="inline-flex items-center gap-1.5 rounded-full bg-terracotta px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-terracotta-dark"
                    >
                      Explore FUE <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      to="/fut"
                      className="inline-flex items-center gap-1.5 rounded-full border border-sand px-5 py-2.5 text-sm font-semibold text-ink transition hover:border-petrol hover:text-petrol"
                    >
                      Explore FUT
                    </Link>
                    <Link
                      to="/procedures"
                      className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-semibold text-petrol hover:text-terracotta"
                    >
                      All procedures →
                    </Link>
                  </div>
                </div>
                <div className="md:col-span-4">
                  <button
                    type="button"
                    onClick={() =>
                      setZoom({
                        src: '/images/procedure0.jpg',
                        alt: 'Hair Transplant Before and After',
                        caption: 'Follicular unit micro grafting procedure and Before & After comparison at The Sparsh Klinic.',
                      })
                    }
                    className="group relative block w-full overflow-hidden rounded-2xl border border-sand bg-cream p-2 text-left"
                  >
                    <img
                      src="/images/procedure0.jpg"
                      alt="Hair transplant procedure and before/after result"
                      className="w-full rounded-xl object-cover"
                    />
                    <span className="mt-2 flex items-center justify-center gap-1.5 text-xs font-medium text-ink-muted group-hover:text-terracotta">
                      <ZoomIn className="h-3.5 w-3.5" /> Real Case · Click to Enlarge
                    </span>
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Hair Transplant / Skin & Laser Videos */}
      <section className="border-y border-sand bg-cream-dark/70 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
                Video Gallery
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-semibold text-ink sm:text-3xl">
                Hair Transplant, Skin &amp; Laser Videos
              </h2>
            </div>
            <Link
              to="/videogallery"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-petrol transition hover:text-terracotta"
            >
              View full video gallery <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {HOME_VIDEOS.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        </div>
      </section>

      {/* Continuing Medical Education (BMJ Certificate) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 rounded-3xl border border-sand bg-white p-6 sm:p-9 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-petrol-soft px-3.5 py-1 text-xs font-semibold text-petrol">
              <Award className="h-3.5 w-3.5" /> Continuing Medical Education
            </span>
            <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
              BMJ Masterclass Certificate of Participation
            </h2>
            <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
              Awarded to Dr. Ankit Kapoor for participating in the BMJ Masterclass Webinar series on Psoriasis (February – March 2021, India &amp; South Asia) — keeping dermatological protocols grounded in current evidence-based practice.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/doctor"
                className="inline-flex items-center gap-1.5 rounded-full border border-sand px-5 py-2.5 text-sm font-semibold text-ink transition hover:border-petrol hover:text-petrol"
              >
                Doctor Credentials <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-7">
            <button
              type="button"
              onClick={() =>
                setZoom({
                  src: '/images/certificate.jpg',
                  alt: 'BMJ Certificate of Participation - Dr. Ankit Kapoor',
                  caption: 'BMJ Masterclass Webinar series on Psoriasis (February – March 2021) — Dr. Ankit Kapoor.',
                })
              }
              className="group relative block w-full overflow-hidden rounded-2xl border border-sand bg-cream p-2.5"
            >
              <img
                src="/images/certificate.jpg"
                alt="BMJ Certificate of Participation for Dr. Ankit Kapoor"
                className="max-h-96 w-full rounded-xl object-contain transition duration-300 group-hover:scale-[1.01]"
              />
              <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-midnight/85 px-3 py-1.5 text-xs font-medium text-white shadow">
                <ZoomIn className="h-3.5 w-3.5" /> Zoom
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Patient Testimonials Preview */}
      <section className="border-t border-sand bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
                Patient Voices
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-semibold text-ink sm:text-3xl">
                What Our Patients Say
              </h2>
            </div>
            <Link
              to="/testimonials"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-petrol transition hover:text-terracotta"
            >
              Read all testimonials <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="flex flex-col justify-between rounded-2xl border border-sand bg-cream p-5"
              >
                <div>
                  <Quote className="h-6 w-6 text-terracotta/60" />
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    “{t.quote}”
                  </p>
                </div>
                <div className="mt-5 border-t border-sand pt-3">
                  <p className="text-sm font-semibold text-ink">{t.name}</p>
                  <p className="text-xs text-ink-muted">{t.location}</p>
                  <p className="mt-1 text-[11px] font-medium text-petrol">{t.procedure}</p>
                </div>
              </div>
            ))}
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
