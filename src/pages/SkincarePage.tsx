import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Phone, Sparkles } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CtaBanner } from '../components/CtaBanner';
import { CLINIC, SKINCARE_CATEGORIES } from '../data/siteData';

export const SkincarePage: React.FC = () => {
  return (
    <div>
      <PageHeader
        eyebrow="Dermatology & Cosmetology"
        title="Skin Care Services"
        description="Comprehensive clinical dermatology, medical cosmetology, laser aesthetics, and dermato-surgery led by Dr. Ankit Kapoor & Dr. Bhavna Kapoor."
        breadcrumb="Skin Care"
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {SKINCARE_CATEGORIES.map((cat) => (
            <div key={cat.title} className="flex flex-col rounded-3xl border border-sand bg-white p-7 card-hover">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-terracotta-soft text-terracotta">
                <Sparkles className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-display text-2xl font-semibold text-ink">{cat.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{cat.subtitle}</p>
              <ul className="mt-5 space-y-2.5 border-t border-sand pt-5">
                {cat.treatments.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-ink">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-petrol" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-3xl border border-petrol/20 bg-petrol-soft p-7 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-display text-xl font-semibold text-ink">
              Looking for Carbon Peel, Tattoo Removal, HydraFacial or mnRF?
            </h3>
            <p className="mt-1 text-sm text-ink-muted">
              Explore all advanced laser and non-surgical technologies available at our Gomti Nagar clinic.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/laser"
              className="inline-flex items-center gap-2 rounded-full bg-petrol px-5 py-2.5 text-sm font-semibold text-white hover:bg-petrol-dark"
            >
              Laser Treatments <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={CLINIC.skinPhoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-petrol px-5 py-2.5 text-sm font-semibold text-petrol hover:bg-white"
            >
              <Phone className="h-4 w-4" /> {CLINIC.skinPhone}
            </a>
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
};
