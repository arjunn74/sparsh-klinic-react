import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import { CLINIC } from '../data/siteData';

interface CtaBannerProps {
  title?: string;
  description?: string;
}

export const CtaBanner: React.FC<CtaBannerProps> = ({
  title = 'Ready to discuss your hair or skin goals?',
  description = 'Reach out to Dr. Ankit Kapoor & Dr. Bhavna Kapoor’s team in Gomti Nagar, Lucknow. Online inquiries receive a response within 24 hours.',
}) => {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-midnight via-[#15313e] to-petrol px-6 py-10 text-white shadow-xl sm:px-10 sm:py-12 lg:flex lg:items-center lg:justify-between lg:gap-10">
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-terracotta/25 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f0a97a]">
            Personal Consultation · 0% EMI Available
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
            {title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
            {description}
          </p>
        </div>
        <div className="relative mt-6 flex flex-wrap gap-3 lg:mt-0 lg:flex-nowrap">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-terracotta-dark"
          >
            Book Consultation <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href={CLINIC.hairPhoneHref}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
          >
            <Phone className="h-4 w-4" /> {CLINIC.hairPhone}
          </a>
        </div>
      </div>
    </section>
  );
};
