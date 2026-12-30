import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone, Sparkles, Zap } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CtaBanner } from '../components/CtaBanner';
import { VideoCard } from '../components/VideoCard';
import { CLINIC, HOME_VIDEOS, LASER_TREATMENTS } from '../data/siteData';

export const LaserPage: React.FC = () => {
  const laserVideo = HOME_VIDEOS[2];

  return (
    <div>
      <PageHeader
        eyebrow="Advanced Aesthetic Technology"
        title="Laser & Non-Surgical Treatments"
        description="Modern dermatological lasers, micro-needling radiofrequency, HydraFacial, and regenerative hair thinning therapies overseen by qualified MD specialists."
        breadcrumb="Laser"
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {LASER_TREATMENTS.map((t) => (
            <div key={t.name} className="flex flex-col rounded-3xl border border-sand bg-white p-6 card-hover">
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-petrol-soft text-petrol">
                  <Zap className="h-5 w-5" />
                </div>
                <span className="rounded-full bg-terracotta-soft px-3 py-1 text-[11px] font-semibold text-terracotta">
                  {t.tag}
                </span>
              </div>
              <h2 className="mt-4 font-display text-xl font-semibold text-ink">{t.name}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">{t.description}</p>
              <div className="mt-4 border-t border-sand/80 pt-3">
                <p className="text-xs font-medium text-petrol">
                  <span className="font-semibold text-ink">Ideal for:</span> {t.idealFor}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-8 rounded-3xl border border-sand bg-white p-6 sm:p-9 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
              <Sparkles className="h-3.5 w-3.5" /> Direct Skin & Laser Helpline
            </span>
            <h2 className="mt-2 font-display text-2xl font-semibold text-ink sm:text-3xl">
              See Laser Care in Action
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              Every laser session at The Sparsh Klinic is customized to your skin type under specialist supervision using proper protective protocols. Call our dedicated Skin & Laser helpline to schedule an evaluation.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={CLINIC.skinPhoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-petrol px-6 py-3 text-sm font-semibold text-white hover:bg-petrol-dark"
              >
                <Phone className="h-4 w-4" /> Skin & Laser: {CLINIC.skinPhone}
              </a>
              <Link
                to="/skincare"
                className="inline-flex items-center gap-2 rounded-full border border-sand px-5 py-3 text-sm font-semibold text-ink hover:border-terracotta hover:text-terracotta"
              >
                View Skin Care <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <VideoCard video={laserVideo} />
          </div>
        </div>
      </section>

      <CtaBanner title="Book a personalized Skin & Laser consultation" />
    </div>
  );
};
