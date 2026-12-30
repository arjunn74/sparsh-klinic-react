import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CreditCard, Phone, Sparkles, Tag } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CtaBanner } from '../components/CtaBanner';
import { CLINIC } from '../data/siteData';

export const OffersPage: React.FC = () => {
  return (
    <div>
      <PageHeader
        eyebrow="Seasonal Packages"
        title="Special Offers"
        description="Discover periodic promotional packages, combo offers, and 0% EMI payment flexibility for hair transplant, skin, and laser procedures at The Sparsh Klinic."
        breadcrumb="Special Offers"
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-sand bg-white p-4 text-center editorial-shadow">
              <img
                src="/images/offers-editorial.jpg"
                alt="Seasonal skin, laser, and aesthetic wellness packages"
                className="mx-auto w-full rounded-2xl object-cover"
              />
              <p className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-terracotta-soft px-4 py-1.5 text-xs font-semibold text-terracotta">
                <Tag className="h-3.5 w-3.5" /> Ask About Current Clinic Offers
              </p>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
              Current Hair, Skin & Laser Package Inquiries
            </h2>
            <p className="text-base leading-relaxed text-ink-muted">
              The Sparsh Klinic periodically introduces seasonal promotional packages, combo skin/laser treatments, and discounted consultation or health checkup offers. Because exact terms and availability vary by season and individual graft/skin plan, contact our desk directly for today’s active offer.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-sand bg-white p-5">
                <CreditCard className="h-5 w-5 text-terracotta" />
                <h3 className="mt-3 font-display text-lg font-semibold text-ink">0% EMI Available</h3>
                <p className="mt-1 text-sm text-ink-muted">
                  Spread your hair transplant or aesthetic treatment across accessible monthly installments.
                </p>
                <Link to="/hair-transplant-emi" className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-petrol hover:text-terracotta">
                  Learn about 0% EMI →
                </Link>
              </div>
              <div className="rounded-2xl border border-sand bg-white p-5">
                <Sparkles className="h-5 w-5 text-petrol" />
                <h3 className="mt-3 font-display text-lg font-semibold text-ink">Combo Skin & Laser Care</h3>
                <p className="mt-1 text-sm text-ink-muted">
                  Inquire about bundled sessions for Carbon Peel, HydraFacial, Q-Switched, mnRF, or Hair Reduction.
                </p>
                <Link to="/laser" className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-petrol hover:text-terracotta">
                  View laser treatments →
                </Link>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-white hover:bg-terracotta-dark"
              >
                Inquire for Latest Offers <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={CLINIC.hairPhoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-sand bg-white px-5 py-3 text-sm font-semibold text-ink hover:border-petrol hover:text-petrol"
              >
                <Phone className="h-4 w-4" /> {CLINIC.hairPhone}
              </a>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
};
