import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, CreditCard, Phone } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CtaBanner } from '../components/CtaBanner';
import { CLINIC } from '../data/siteData';

export const EmiPage: React.FC = () => {
  return (
    <div>
      <PageHeader
        eyebrow="Flexible Payment Plans"
        title="Hair Transplant on 0% EMI"
        description="Making advanced FUE and FUT hair restoration and aesthetic procedures financially accessible through convenient Equated Monthly Installment options."
        breadcrumb="0% EMI Options"
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-sand bg-white p-4 text-center editorial-shadow">
              <img
                src="/images/emi-editorial.jpg"
                alt="Flexible 0% EMI healthcare payment planning"
                className="mx-auto w-full rounded-2xl object-cover"
              />
              <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-terracotta-soft px-4 py-2 text-xs font-semibold text-terracotta">
                <CreditCard className="h-4 w-4" /> Now! 0% EMI is Available
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
              Restore Your Confidence Without Financial Delay
            </h2>
            <p className="text-base leading-relaxed text-ink-muted">
              At The Sparsh Klinic, Lucknow, we provide world-class hair transplant and cosmetic treatments at the best possible price. To make procedures even more convenient and accessible, eligible patients can opt for our <strong>0% EMI (Equated Monthly Installment)</strong> facility.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { title: 'Consultation First', desc: 'Confirm your technique (FUE or FUT) and required graft count with our doctors.' },
                { title: 'Check EMI Eligibility', desc: 'Speak with our front desk team about available monthly installment options.' },
                { title: 'Simple Documentation', desc: 'Quick, hassle-free processing prior to scheduling your procedure date.' },
                { title: 'Same Quality Care', desc: 'Zero compromise on surgeon involvement, hygiene, or post-surgery follow-up.' },
              ].map((step, i) => (
                <div key={step.title} className="rounded-2xl border border-sand bg-white p-5">
                  <span className="text-xs font-bold text-terracotta">0{i + 1}</span>
                  <h3 className="mt-1 font-display text-lg font-semibold text-ink">{step.title}</h3>
                  <p className="mt-1 text-sm text-ink-muted">{step.desc}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-white hover:bg-terracotta-dark"
              >
                Ask About 0% EMI <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={CLINIC.hairPhoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-sand bg-white px-5 py-3 text-sm font-semibold text-ink hover:border-petrol hover:text-petrol"
              >
                <Phone className="h-4 w-4" /> {CLINIC.hairPhone}
              </a>
            </div>

            <p className="flex items-start gap-2 text-xs text-ink-muted">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-petrol" />
              Terms, tenure options, and eligibility for 0% EMI plans are finalized directly at The Sparsh Klinic desk based on the chosen procedure plan.
            </p>
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
};
