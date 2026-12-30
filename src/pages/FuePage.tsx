import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock, Scissors, ShieldCheck } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CtaBanner } from '../components/CtaBanner';

export const FuePage: React.FC = () => {
  return (
    <div>
      <PageHeader
        eyebrow="Minimally Invasive · Stitch-Less"
        title="FUE Hair Transplantation"
        description="Follicular Unit Extraction harvests individual hair follicles directly from the donor area with tiny micro-punches — no linear strip, no stitches, and swift recovery."
        breadcrumb="FUE Hair Transplantation"
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <div>
              <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
                How FUE Works at The Sparsh Klinic
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-muted">
                Under local anesthesia, individual hair follicles are carefully extracted directly from the donor area using tiny micro-punches ranging from 0.6mm to 1.25mm in diameter. Once harvested, these grafts are thoughtfully reinserted into the thinning or balding recipient areas using micro-blades to follow the natural direction and angle of your hair.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { icon: Scissors, label: 'Punch Size', value: '0.6 – 1.25 mm' },
                { icon: ShieldCheck, label: 'Sutures Needed', value: 'None (Stitch-less)' },
                { icon: Clock, label: 'Typical Recovery', value: '~7 Days' },
              ].map((s) => (
                <div key={s.label} className="rounded-2xl border border-sand bg-white p-5">
                  <s.icon className="h-5 w-5 text-terracotta" />
                  <p className="mt-3 text-xs font-medium uppercase tracking-wider text-ink-muted">{s.label}</p>
                  <p className="mt-1 font-display text-xl font-semibold text-ink">{s.value}</p>
                </div>
              ))}
            </div>

            <div className="rounded-3xl border border-sand bg-white p-6 sm:p-8">
              <h3 className="font-display text-xl font-semibold text-ink">Step-by-Step Overview</h3>
              <ol className="mt-5 space-y-4">
                {[
                  ['1. Donor Evaluation & Hairline Design', 'Assessment of occipital/temporal donor density, hair loss stability, and planning a natural hairline suited to your facial proportions.'],
                  ['2. Local Anesthesia', 'Targeted local anesthesia keeps the procedure comfortable while you remain awake and relaxed.'],
                  ['3. Micro-Punch Extraction', 'Individual follicular units are harvested gently using 0.6mm to 1.25mm micro-punches without removing a strip of scalp.'],
                  ['4. Micro-Blade Implantation', 'Grafts are implanted into recipient sites created with precision micro-blades, even in between existing hair without harming adjacent roots.'],
                  ['5. Swift Recovery & Growth', 'Tiny punctate marks heal quickly within roughly 7 days. New hair growth typically starts around 3 months post-procedure.'],
                ].map(([title, desc]) => (
                  <li key={title} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-petrol" />
                    <div>
                      <p className="font-semibold text-ink">{title}</p>
                      <p className="text-sm text-ink-muted">{desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-3xl border border-sand bg-white p-6">
              <h3 className="font-display text-lg font-semibold text-ink">Key Benefits of FUE</h3>
              <ul className="mt-4 space-y-3 text-sm text-ink-muted">
                {[
                  'Minimally invasive & stitch-less',
                  'Only tiny punctate white marks easily concealed by surrounding hair',
                  'Ideal for patients who prefer shorter hairstyles',
                  'No linear strip scar in the donor area',
                  'Swift recovery time within ~7 days',
                  'Can be placed between existing hair for early-stage thinning',
                ].map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-sand bg-cream-dark/70 p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-petrol">Compare</p>
              <h3 className="mt-1 font-display text-lg font-semibold text-ink">Considering FUT Strip Method?</h3>
              <p className="mt-2 text-sm text-ink-muted">
                Explore how FUT maximizes graft yield for larger bald patches in a single session.
              </p>
              <Link
                to="/fut"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-petrol hover:text-terracotta"
              >
                View FUT details <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <CtaBanner title="Find out if FUE is right for you" />
    </div>
  );
};
