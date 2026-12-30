import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, ChevronLeft, ChevronRight, CreditCard, MapPin, ShieldCheck } from 'lucide-react';
import { HERO_SLIDES } from '../data/siteData';

export const HeroCarousel: React.FC = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[active];

  return (
    <section className="relative overflow-hidden bg-midnight text-white">
      <div className="absolute inset-0">
        {HERO_SLIDES.map((s, idx) => (
          <img
            key={s.id}
            src={s.image}
            alt={s.imageAlt}
            className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${
              idx === active ? 'opacity-25' : 'opacity-0'
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-midnight via-midnight/90 to-petrol/75" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6 animate-fade-in-up" key={slide.id}>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-[#f5c7a7] backdrop-blur">
              <MapPin className="h-3.5 w-3.5" />
              {slide.eyebrow}
            </span>
            <h1 className="mt-5 font-display text-3xl font-semibold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[2.85rem]">
              {slide.title}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              {slide.subtitle}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to={slide.ctaTo}
                className="inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-terracotta-dark"
              >
                {slide.ctaLabel} <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to={slide.secondaryTo}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
              >
                {slide.secondaryLabel}
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-5 text-xs font-medium text-white/80">
              <a
                href="#icons-of-health"
                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[#fde2c8] ring-1 ring-[#f0a97a]/40 transition hover:bg-terracotta hover:text-white hover:ring-terracotta"
              >
                <Award className="h-4 w-4 text-[#f0a97a]" /> Icons of Health 2016 Honoree
              </a>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#f0a97a]" /> FUE, FUT & FoEx
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CreditCard className="h-4 w-4 text-[#f0a97a]" /> 0% EMI Available
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-white/5 p-2 shadow-2xl backdrop-blur-sm">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-midnight">
                {HERO_SLIDES.map((s, idx) => (
                  <img
                    key={s.id}
                    src={s.image}
                    alt={s.imageAlt}
                    className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${
                      idx === active ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                ))}
              </div>
              <div className="mt-3 flex items-center justify-between px-2 pb-1">
                <div className="flex items-center gap-2">
                  {HERO_SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setActive(idx)}
                      aria-label={`Show slide ${idx + 1}: ${s.title}`}
                      className={`h-2 rounded-full transition-all ${
                        idx === active ? 'w-8 bg-terracotta' : 'w-2 bg-white/40 hover:bg-white/70'
                      }`}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setActive((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
                    aria-label="Previous slide"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-terracotta"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActive((prev) => (prev + 1) % HERO_SLIDES.length)}
                    aria-label="Next slide"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-terracotta"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
